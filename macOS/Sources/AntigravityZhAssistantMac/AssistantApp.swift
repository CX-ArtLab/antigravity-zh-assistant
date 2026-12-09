import AppKit
import SwiftUI
import Foundation
import Darwin
import CryptoKit

private let appName = "Antigravity 中文助手"
private let appVersion = (Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String) ?? "0.6.51"
private let manifestURL = URL(string: "https://raw.githubusercontent.com/CX-ARTLab/antigravity-zh-assistant/main/translation/manifest.json")!
private let latestAppURL = URL(string: "https://raw.githubusercontent.com/CX-ARTLab/antigravity-zh-assistant/main/updates/latest.json")!
private let defaultMacZipURL = URL(string: "https://github.com/CX-ARTLab/antigravity-zh-assistant/releases/latest/download/AntigravityZhAssistant-macOS-apple-silicon.zip")!
private let defaultReleaseURL = URL(string: "https://github.com/CX-ARTLab/antigravity-zh-assistant/releases/latest")!

private func assistantIconImage() -> NSImage {
    if let bundled = Bundle.main.url(forResource: "assistant-icon", withExtension: "png"),
       let image = NSImage(contentsOf: bundled) { return image }
    let cwd = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
    let repositoryRoot = cwd.lastPathComponent == "macOS" ? cwd.deletingLastPathComponent() : cwd
    let candidates = [
        cwd.appendingPathComponent("Resources/assistant-icon.png"),
        repositoryRoot.appendingPathComponent("macOS/Resources/assistant-icon.png"),
        repositoryRoot.appendingPathComponent("src/Assets/assistant-icon.png")
    ]
    for url in candidates {
        if let image = NSImage(contentsOf: url) { return image }
    }
    return NSImage(size: NSSize(width: 64, height: 64))
}

private enum AssistantError: LocalizedError {
    case noDebugPort
    case staleDebugPort
    case noTarget
    case invalidResponse
    case notInstalled
    case restartRequired
    case zeroTranslations

    var errorDescription: String? {
        switch self {
        case .noDebugPort:
            return "未检测到调试端口，点击「启动并汉化」以打开 Antigravity。"
        case .staleDebugPort:
            return "本地调试端口无响应（可能是上次退出遗留的端口文件）。"
        case .noTarget:
            return "调试端口已连接，但尚未找到 Antigravity 主窗口，请等待窗口加载后重试。"
        case .invalidResponse:
            return "Antigravity 调试接口返回了异常响应，脚本注入未确认成功。"
        case .notInstalled:
            return "未找到 Antigravity 桌面应用，请确认已安装至「应用程序」。"
        case .restartRequired:
            return "检测到 Antigravity 已在运行但未开启调试接口。请保存工作退出后再点击「启动并汉化」（或开启「无感启动」）。"
        case .zeroTranslations:
            return "已连接到页面，但未命中任何可汉化词条（官方界面可能已改版）。"
        }
    }
}

private final class CDPClient {
    private let socket: URLSessionWebSocketTask
    private var nextID = 1

    init(webSocketURL: URL) {
        let task = URLSession.shared.webSocketTask(with: webSocketURL)
        task.resume()
        self.socket = task
    }

    func evaluate(_ expression: String) async throws -> Any? {
        let params: [String: Any] = ["expression": expression, "returnByValue": true, "awaitPromise": false]
        let result = try await sendViaSocket(params: params)
        if let exception = result["exceptionDetails"] as? [String: Any] {
            throw NSError(domain: "CDP", code: 1, userInfo: [NSLocalizedDescriptionKey: String(describing: exception)])
        }
        return (result["result"] as? [String: Any])?["value"]
    }

    private func sendViaSocket(params: [String: Any]) async throws -> [String: Any] {
        let id = nextID
        nextID += 1
        let data = try JSONSerialization.data(withJSONObject: ["id": id, "method": "Runtime.evaluate", "params": params])
        try await socket.send(.string(String(decoding: data, as: UTF8.self)))

        while true {
            let payload: Data
            switch try await socket.receive() {
            case .string(let text): payload = Data(text.utf8)
            case .data(let data): payload = data
            @unknown default: throw AssistantError.invalidResponse
            }
            guard let object = try JSONSerialization.jsonObject(with: payload) as? [String: Any],
                  object["id"] as? Int == id else { continue }
            if object["error"] != nil { throw AssistantError.invalidResponse }
            guard let result = object["result"] as? [String: Any] else { throw AssistantError.invalidResponse }
            return result
        }
    }

    func close() {
        socket.cancel(with: .normalClosure, reason: nil)
    }
}

private final class DevToolsDiscovery {
    func targets() async throws -> [URL] {
        let ports = portCandidates().compactMap { url -> Int? in
            guard let text = try? String(contentsOf: url, encoding: .utf8),
                  let firstLine = text.split(whereSeparator: \.isNewline).first,
                  let port = Int(firstLine.trimmingCharacters(in: .whitespacesAndNewlines)),
                  (1...65535).contains(port) else { return nil }
            return port
        }
        guard !ports.isEmpty else { throw AssistantError.noDebugPort }
        var anyPortResponded = false
        for port in ports {
            for host in ["127.0.0.1", "[::1]"] {
                guard let url = URL(string: "http://\(host):\(port)/json/list") else { continue }
                let request = URLRequest(url: url, timeoutInterval: 1.8)
                guard let (data, _) = try? await URLSession.shared.data(for: request),
                      let pages = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]] else { continue }
                anyPortResponded = true
                let matches = pages.compactMap { page -> URL? in
                    guard (page["type"] as? String) == "page",
                          let rawURL = page["url"] as? String,
                          rawURL.contains("127.0.0.1") || rawURL.contains("localhost") || rawURL.contains("[::1]"),
                          let rawWebSocket = page["webSocketDebuggerUrl"] as? String,
                          let webSocketURL = URL(string: rawWebSocket) else { return nil }
                    return webSocketURL
                }
                if !matches.isEmpty { return matches }
            }
        }
        throw anyPortResponded ? AssistantError.noTarget : AssistantError.staleDebugPort
    }

    private func portCandidates() -> [URL] {
        let home = FileManager.default.homeDirectoryForCurrentUser
        let paths = [
            home.appendingPathComponent("Library/Application Support/Antigravity/DevToolsActivePort"),
            home.appendingPathComponent("Library/Application Support/Google/Antigravity/DevToolsActivePort"),
            home.appendingPathComponent(".config/Antigravity/DevToolsActivePort"),
            home.appendingPathComponent(".antigravity/DevToolsActivePort")
        ]
        return paths.filter { FileManager.default.fileExists(atPath: $0.path) }
    }
}

@MainActor
private final class AppModel: ObservableObject {
    @Published var status = "启动并汉化"
    @Published var detail = ""
    @Published var isLocalized = false
    @Published var isBusy = false
    @Published var autoUpdate: Bool
    @Published var launchAtLogin: Bool
    @Published var seamlessLaunch: Bool
    @Published var silentMode: Bool
    @Published var showMenuBarIcon: Bool
    @Published var antigravityVersion = "未检测"
    @Published var adaptedAntigravityVersion = ""
    @Published var unknownCount = 0
    @Published var translatedCount = 0
    @Published var availableAppVersion: String?
    @Published var isUpdatingApp = false

    var onSilentModeChanged: ((Bool) -> Void)?
    var onMenuBarIconChanged: ((Bool) -> Void)?
    var hasVisibleMainWindow: (() -> Bool)?

    private var translationPack: [String: String] = [:]
    private var unknownStrings = Set<String>()
    private var monitorTask: Task<Void, Never>?
    private let discovery = DevToolsDiscovery()
    private var localizationPaused = false
    private var knownRunningPIDs = Set<pid_t>()
    private var relaunchedPIDs = Set<pid_t>()
    private var lastRelaunchAt: Date = .distantPast
    private var lastCloudCheckAt: Date = .distantPast
    private var autoAttemptedUpdateVersion: String?
    private var latestMacZipURL: URL = defaultMacZipURL
    private var latestMacSha256: String?
    private var latestReleaseURL: URL = defaultReleaseURL

    var isAntigravityNewerThanAdapted: Bool {
        guard let first = antigravityVersion.first, first.isNumber,
              !adaptedAntigravityVersion.isEmpty else { return false }
        return Self.comparePackVersions(antigravityVersion, adaptedAntigravityVersion) == .orderedDescending
    }

    init() {
        autoUpdate = UserDefaults.standard.object(forKey: "AutoUpdate") as? Bool ?? true
        launchAtLogin = LaunchAtLogin.isEnabled
        seamlessLaunch = UserDefaults.standard.bool(forKey: "SeamlessLaunch")
        silentMode = UserDefaults.standard.bool(forKey: "SilentMode")
        showMenuBarIcon = UserDefaults.standard.bool(forKey: "ShowMenuBarIcon")
        translationPack = Self.loadTranslationPack()
        adaptedAntigravityVersion = Self.effectiveAdaptedAntigravityVersion()
        antigravityVersion = detectAntigravityVersion()
        let initialRunning = NSRunningApplication.runningApplications(withBundleIdentifier: "com.google.antigravity")
        knownRunningPIDs = Set(initialRunning.map(\.processIdentifier))

        if autoUpdate {
            Task { [weak self] in
                await self?.checkCloudUpdatesIfNeeded(force: false)
            }
        }

        monitorTask = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(nanoseconds: 3_000_000_000)
                guard let self else { continue }
                self.refreshRunningPIDSnapshotIfIdle()
                guard (self.autoUpdate || self.seamlessLaunch), !self.isBusy, !self.localizationPaused else { continue }
                await self.applyLocalization(silent: true)
            }
        }
    }

    deinit { monitorTask?.cancel() }

    private func refreshRunningPIDSnapshotIfIdle() {
        if !seamlessLaunch {
            let running = NSRunningApplication.runningApplications(withBundleIdentifier: "com.google.antigravity")
            knownRunningPIDs = Set(running.map(\.processIdentifier))
        }
    }

    func applyLocalization(silent: Bool = false) async {
        guard !isBusy else { return }
        isBusy = true
        defer { isBusy = false }
        if !silent {
            status = "正在连接"
            detail = "正在连接 Antigravity 并应用汉化……"
        }
        do {
            let targets: [URL]
            do {
                targets = try await findTargets(allowLaunch: !silent)
            } catch AssistantError.restartRequired where seamlessLaunch {
                guard await tryColdStartRelayIfNeeded() else {
                    syncKnownPIDs()
                    throw AssistantError.restartRequired
                }
                var relayedTargets: [URL]?
                for _ in 0..<16 {
                    if let found = try? await discovery.targets() {
                        relayedTargets = found
                        break
                    }
                    try? await Task.sleep(nanoseconds: 500_000_000)
                }
                syncKnownPIDs()
                guard let resolved = relayedTargets else { throw AssistantError.noTarget }
                targets = resolved
            }
            syncKnownPIDs()
            if !silent { localizationPaused = false }
            if autoUpdate {
                await checkCloudUpdatesIfNeeded(force: false)
            }
            let script = try makeTranslationScript()
            var found = Set<String>()
            var totalTranslated = 0
            try await visit(targets) { client in
                _ = try await client.evaluate("localStorage.removeItem('__antigravityZhAssistantDisabled'); true")
                guard let outcome = try await client.evaluate(script) as? [String: Any],
                      outcome["ok"] as? Bool == true,
                      outcome["disabled"] == nil else { throw AssistantError.invalidResponse }
                totalTranslated += (outcome["translatedCount"] as? Int) ?? 1
                if let values = try await client.evaluate("window.__antigravityZhAssistant?.collectUnknown?.() || []") as? [String] {
                    found.formUnion(values.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) })
                }
            }
            guard totalTranslated > 0 else { throw AssistantError.zeroTranslations }
            unknownStrings = found
            unknownCount = found.count
            translatedCount = totalTranslated
            antigravityVersion = detectAntigravityVersion()
            adaptedAntigravityVersion = Self.effectiveAdaptedAntigravityVersion()
            saveReport()
            isLocalized = true
            status = "汉化已生效"
            detail = found.isEmpty ? "界面已扫描，当前没有发现待适配的系统词条。" : "发现 \(found.count) 条待适配系统文字。"
        } catch {
            syncKnownPIDs()
            isLocalized = false
            status = "启动并汉化"
            if !silent || !(error is AssistantError && (error as? AssistantError) == .noDebugPort) {
                detail = error.localizedDescription
            }
        }
    }

    private func syncKnownPIDs() {
        let running = NSRunningApplication.runningApplications(withBundleIdentifier: "com.google.antigravity")
        knownRunningPIDs = Set(running.map(\.processIdentifier))
    }

    func toggleLocalization() async {
        guard !isBusy else { return }
        guard isLocalized else {
            await applyLocalization()
            return
        }

        isBusy = true
        defer { isBusy = false }
        do {
            try await visit(findTargets(allowLaunch: false)) { client in
                _ = try await client.evaluate("window.__antigravityZhAssistant?.restore?.() || {ok:true}")
            }
            localizationPaused = true
            isLocalized = false
            translatedCount = 0
            status = "启动并汉化"
            detail = "已恢复 Antigravity 官方英文界面。"
        } catch { detail = error.localizedDescription }
    }

    private func visit(_ targets: [URL], action: (CDPClient) async throws -> Void) async throws {
        for target in targets {
            let client = CDPClient(webSocketURL: target)
            do {
                try await action(client)
            } catch {
                client.close()
                throw error
            }
            client.close()
        }
    }

    private func findTargets(allowLaunch: Bool) async throws -> [URL] {
        do {
            return try await discovery.targets()
        } catch let discoveryError {
            let identifier = "com.google.antigravity"
            let running = NSRunningApplication.runningApplications(withBundleIdentifier: identifier)
            if !running.isEmpty {
                if case AssistantError.noTarget = discoveryError {
                    throw AssistantError.noTarget
                }
                throw AssistantError.restartRequired
            }
            guard allowLaunch else { throw discoveryError }
            guard let appURL = NSWorkspace.shared.urlForApplication(withBundleIdentifier: identifier),
                  let app = Bundle(url: appURL), app.bundleIdentifier == identifier else {
                throw AssistantError.notInstalled
            }
            let task = Process()
            task.executableURL = URL(fileURLWithPath: "/usr/bin/open")
            task.arguments = ["-a", appURL.path, "--args", "--remote-debugging-port=0"]
            try task.run()
            task.waitUntilExit()
            for _ in 0..<50 {
                if let targets = try? await discovery.targets() {
                    return targets
                }
                try await Task.sleep(nanoseconds: 400_000_000)
            }
            throw AssistantError.noTarget
        }
    }

    func setAutoUpdate(_ value: Bool) {
        autoUpdate = value
        UserDefaults.standard.set(value, forKey: "AutoUpdate")
        if value {
            Task { [weak self] in
                await self?.checkCloudUpdatesIfNeeded(force: false)
            }
        }
    }

    func setLaunchAtLogin(_ value: Bool) {
        launchAtLogin = value
        UserDefaults.standard.set(value, forKey: "LaunchAtLogin")
        LaunchAtLogin.setEnabled(value)
    }

    func setSeamlessLaunch(_ value: Bool) {
        seamlessLaunch = value
        UserDefaults.standard.set(value, forKey: "SeamlessLaunch")
        syncKnownPIDs()
    }

    func setShowMenuBarIcon(_ value: Bool) {
        showMenuBarIcon = value
        UserDefaults.standard.set(value, forKey: "ShowMenuBarIcon")
        onMenuBarIconChanged?(value)
    }

    func setSilentMode(_ value: Bool) {
        if value && !silentMode {
            let alert = NSAlert()
            alert.alertStyle = .informational
            alert.messageText = "已开启静默运行"
            alert.informativeText = "开启后将隐藏主窗口，并不再显示在下方程序坞（Dock）中；平时在后台安静守护，不会打扰您。\n\n如需调整任何参数，只需重新运行本程序即可随时调出窗口。"
            let menuBarCheck = NSButton(checkboxWithTitle: "同时在顶部菜单栏保留小图标", target: nil, action: nil)
            menuBarCheck.state = showMenuBarIcon ? .on : .off
            menuBarCheck.sizeToFit()
            alert.accessoryView = menuBarCheck
            alert.addButton(withTitle: "好的，转入后台")
            alert.addButton(withTitle: "取消")
            if alert.runModal() != .alertFirstButtonReturn {
                return
            }
            let keepIcon = (menuBarCheck.state == .on)
            if keepIcon != showMenuBarIcon {
                setShowMenuBarIcon(keepIcon)
            }
        }
        silentMode = value
        UserDefaults.standard.set(value, forKey: "SilentMode")
        detail = value
            ? "已开启静默运行：窗口与 Dock 图标已隐藏，重新运行本程序可随时调出窗口。"
            : "已关闭静默运行：已恢复程序坞（Dock）图标与常规窗口模式。"
        onSilentModeChanged?(value)
    }

    private func tryColdStartRelayIfNeeded() async -> Bool {
        guard seamlessLaunch else { return false }
        guard Date().timeIntervalSince(lastRelaunchAt) >= 30 else { return false }
        let identifier = "com.google.antigravity"
        let running = NSRunningApplication.runningApplications(withBundleIdentifier: identifier)
        let now = Date()
        guard let candidate = running.first(where: { app in
            let pid = app.processIdentifier
            guard !relaunchedPIDs.contains(pid) else { return false }
            let isNewlyObservedPID = !knownRunningPIDs.contains(pid)
            let isRecentLaunchDate: Bool = {
                guard let launched = app.launchDate else { return false }
                let uptime = now.timeIntervalSince(launched)
                return uptime >= 0 && uptime <= 15.0
            }()
            return isNewlyObservedPID || isRecentLaunchDate
        }) else {
            return false
        }
        guard let appURL = candidate.bundleURL ?? NSWorkspace.shared.urlForApplication(withBundleIdentifier: identifier) else {
            return false
        }

        relaunchedPIDs.insert(candidate.processIdentifier)
        lastRelaunchAt = now
        _ = candidate.terminate()

        let deadline = Date().addingTimeInterval(5.0)
        while Date() < deadline {
            if NSRunningApplication.runningApplications(withBundleIdentifier: identifier).isEmpty {
                break
            }
            try? await Task.sleep(nanoseconds: 150_000_000)
        }
        guard NSRunningApplication.runningApplications(withBundleIdentifier: identifier).isEmpty else {
            return false
        }

        let task = Process()
        task.executableURL = URL(fileURLWithPath: "/usr/bin/open")
        task.arguments = ["-a", appURL.path, "--args", "--remote-debugging-port=0"]
        do {
            try task.run()
            task.waitUntilExit()
        } catch {
            return false
        }
        try? await Task.sleep(nanoseconds: 1_200_000_000)
        syncKnownPIDs()
        for app in NSRunningApplication.runningApplications(withBundleIdentifier: identifier) {
            relaunchedPIDs.insert(app.processIdentifier)
        }
        return true
    }

    private static func cacheBustedURL(_ url: URL) -> URL {
        guard var comps = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return url }
        var items = comps.queryItems ?? []
        items.append(URLQueryItem(name: "t", value: String(Int(Date().timeIntervalSince1970))))
        comps.queryItems = items
        return comps.url ?? url
    }

    func checkCloudUpdatesIfNeeded(force: Bool) async {
        let now = Date()
        if !force && now.timeIntervalSince(lastCloudCheckAt) < 1800 {
            return
        }
        lastCloudCheckAt = now
        do {
            try await updateTranslationPack()
        } catch { }
        await checkForAppUpdate()
    }

    private func checkForAppUpdate() async {
        do {
            let (data, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(latestAppURL))
            guard let info = try JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let remoteVersion = info["version"] as? String,
                  !remoteVersion.isEmpty else { return }
            if let relStr = info["releaseUrl"] as? String, let relURL = URL(string: relStr) {
                latestReleaseURL = relURL
            }
            if let macStr = info["macosDownloadUrl"] as? String, let macURL = URL(string: macStr) {
                latestMacZipURL = macURL
            }
            if let sha = info["macosSha256"] as? String, sha.count == 64 {
                latestMacSha256 = sha.lowercased()
            } else {
                latestMacSha256 = nil
            }
            guard Self.comparePackVersions(remoteVersion, appVersion) == .orderedDescending else {
                availableAppVersion = nil
                return
            }
            availableAppVersion = remoteVersion
            let windowHidden = !(hasVisibleMainWindow?() ?? true)
            if autoUpdate && windowHidden && autoAttemptedUpdateVersion != remoteVersion && !CommandLine.arguments.contains("--restarted-from-update") {
                autoAttemptedUpdateVersion = remoteVersion
                await performAppSelfUpdate()
            }
        } catch { }
    }

    func performAppSelfUpdate() async {
        guard !isUpdatingApp else { return }
        let bundleURL = Bundle.main.bundleURL
        let parentURL = bundleURL.deletingLastPathComponent()
        guard bundleURL.pathExtension == "app",
              FileManager.default.isWritableFile(atPath: parentURL.path) else {
            NSWorkspace.shared.open(latestReleaseURL)
            return
        }

        isUpdatingApp = true
        detail = "正在下载新版助手 v\(availableAppVersion ?? "")……"
        defer { isUpdatingApp = false }

        let tempDir = FileManager.default.temporaryDirectory.appendingPathComponent("antigravity-zh-update-\(UUID().uuidString)")
        do {
            try FileManager.default.createDirectory(at: tempDir, withIntermediateDirectories: true)
            defer { try? FileManager.default.removeItem(at: tempDir) }

            let (zipData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(latestMacZipURL))
            var expectedHash = latestMacSha256
            if expectedHash == nil {
                let checksumsURL = latestMacZipURL.deletingLastPathComponent().appendingPathComponent("checksums.sha256")
                let (checksumsData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(checksumsURL))
                let checksumsText = String(decoding: checksumsData, as: UTF8.self)
                let expectedName = latestMacZipURL.lastPathComponent
                expectedHash = checksumsText
                    .split(whereSeparator: \.isNewline)
                    .compactMap { line -> String? in
                        let parts = line.split(whereSeparator: { $0 == " " || $0 == "\t" })
                        guard parts.count >= 2 else { return nil }
                        let entryName = String(parts[1]).trimmingCharacters(in: CharacterSet(charactersIn: "*"))
                        let hash = String(parts[0])
                        guard entryName.caseInsensitiveCompare(expectedName) == .orderedSame, hash.count == 64 else { return nil }
                        return hash.lowercased()
                    }
                    .first
            }
            let actualHash = SHA256.hash(data: zipData).map { String(format: "%02x", $0) }.joined()
            guard let expected = expectedHash, actualHash == expected else {
                detail = "安装包 SHA-256 校验失败，已中止自动更新。"
                return
            }
            let zipPath = tempDir.appendingPathComponent("update.zip")
            try zipData.write(to: zipPath, options: .atomic)

            let extractDir = tempDir.appendingPathComponent("extracted")
            try FileManager.default.createDirectory(at: extractDir, withIntermediateDirectories: true)

            let ditto = Process()
            ditto.executableURL = URL(fileURLWithPath: "/usr/bin/ditto")
            ditto.arguments = ["-x", "-k", zipPath.path, extractDir.path]
            try ditto.run()
            ditto.waitUntilExit()
            guard ditto.terminationStatus == 0 else {
                NSWorkspace.shared.open(latestReleaseURL)
                return
            }

            let contents = try FileManager.default.contentsOfDirectory(at: extractDir, includingPropertiesForKeys: nil)
            guard let extractedApp = contents.first(where: { $0.pathExtension == "app" }),
                  FileManager.default.fileExists(atPath: extractedApp.appendingPathComponent("Contents/MacOS/AntigravityZhAssistantMac").path) else {
                NSWorkspace.shared.open(latestReleaseURL)
                return
            }

            _ = try FileManager.default.replaceItemAt(bundleURL, withItemAt: extractedApp)

            let relaunch = Process()
            relaunch.executableURL = URL(fileURLWithPath: "/usr/bin/open")
            var args = ["-n", bundleURL.path, "--args", "--restarted-from-update"]
            if silentMode { args.append("--startup") }
            relaunch.arguments = args
            try relaunch.run()
            NSApp.terminate(nil)
        } catch {
            detail = "自动替换失败，已为您打开下载页面。"
            NSWorkspace.shared.open(latestReleaseURL)
        }
    }

    private func updateTranslationPack() async throws {
        let (manifestData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(manifestURL))
        guard let manifest = try JSONSerialization.jsonObject(with: manifestData) as? [String: Any],
              let version = manifest["version"] as? String,
              let packString = manifest["packUrl"] as? String,
              let url = URL(string: packString) else { return }
        if let adapted = manifest["adaptedAntigravityVersion"] as? String, !adapted.isEmpty {
            UserDefaults.standard.set(adapted, forKey: "AdaptedAntigravityVersion")
            adaptedAntigravityVersion = Self.effectiveAdaptedAntigravityVersion()
        }
        let bundledVersion = Self.bundledTranslationPackVersion()
        guard Self.comparePackVersions(version, bundledVersion) == .orderedDescending else { return }
        if UserDefaults.standard.string(forKey: "TranslationPackVersion") == version { return }
        let (packData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(url))
        guard let pack = try JSONSerialization.jsonObject(with: packData) as? [String: String], !pack.isEmpty else { return }
        translationPack = Self.addingMacOSOverrides(to: pack)
        try packData.write(to: Self.dataDirectory().appendingPathComponent("translation-pack.json"), options: .atomic)
        UserDefaults.standard.set(version, forKey: "TranslationPackVersion")
    }

    func updateTranslationPackManually() async {
        guard !isBusy else { return }
        isBusy = true
        detail = "正在检查词典与程序更新..."
        await checkForAppUpdate()
        do {
            let (manifestData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(manifestURL))
            guard let manifest = try JSONSerialization.jsonObject(with: manifestData) as? [String: Any],
                  let version = manifest["version"] as? String,
                  let packString = manifest["packUrl"] as? String,
                  let url = URL(string: packString) else {
                detail = "无法解析云端词典清单。"
                isBusy = false
                return
            }
            if let adapted = manifest["adaptedAntigravityVersion"] as? String, !adapted.isEmpty {
                UserDefaults.standard.set(adapted, forKey: "AdaptedAntigravityVersion")
                adaptedAntigravityVersion = Self.effectiveAdaptedAntigravityVersion()
            }
            if let minApp = manifest["minimumAssistantVersion"] as? String,
               Self.comparePackVersions(appVersion, minApp) == .orderedAscending {
                detail = "云端词典需要主程序 v\(minApp)+，请点击上方升级按钮更新主程序。"
                isBusy = false
                return
            }
            let bundledVersion = Self.bundledTranslationPackVersion()
            let cachedVersion = UserDefaults.standard.string(forKey: "TranslationPackVersion") ?? ""
            let effectiveLocal = Self.comparePackVersions(cachedVersion, bundledVersion) == .orderedDescending ? cachedVersion : bundledVersion
            if Self.comparePackVersions(version, effectiveLocal) != .orderedDescending {
                detail = "当前词典已是最新版本（\(effectiveLocal)）。"
                isBusy = false
                return
            }
            detail = "正在下载词典..."
            let (packData, _) = try await URLSession.shared.data(from: Self.cacheBustedURL(url))
            guard let pack = try JSONSerialization.jsonObject(with: packData) as? [String: String], !pack.isEmpty else {
                detail = "下载的词典内容为空。"
                isBusy = false
                return
            }
            translationPack = Self.addingMacOSOverrides(to: pack)
            try packData.write(to: Self.dataDirectory().appendingPathComponent("translation-pack.json"), options: .atomic)
            UserDefaults.standard.set(version, forKey: "TranslationPackVersion")
            if isLocalized {
                isBusy = false
                await applyLocalization(silent: true)
                detail = "词典已更新至 \(version)，并已重新应用。"
                return
            }
            detail = "词典已更新至 \(version)。"
        } catch {
            detail = "检查或下载词典失败，请检查网络连接。"
        }
        isBusy = false
    }

    private func makeTranslationScript() throws -> String {
        guard let url = Self.resourceURL("translator", ext: "js") else { throw AssistantError.invalidResponse }
        var script = try String(contentsOf: url, encoding: .utf8)
        let json = try JSONSerialization.data(withJSONObject: translationPack)
        let encoded = String(decoding: json, as: UTF8.self)
        script = script.replacingOccurrences(of: "__AUTO_ADAPT__", with: autoUpdate ? "true" : "false")
        script = script.replacingOccurrences(of: "__EXTRA_TRANSLATIONS__", with: encoded)
        return script
    }

    private func saveReport() {
        let report: [String: Any] = [
            "assistantVersion": appVersion,
            "antigravityVersion": antigravityVersion,
            "scannedAt": ISO8601DateFormatter().string(from: Date()),
            "count": unknownStrings.count,
            "strings": unknownStrings.sorted()
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: report, options: [.prettyPrinted]) else { return }
        try? data.write(to: Self.dataDirectory().appendingPathComponent("待适配词条.json"), options: .atomic)
    }

    private func detectAntigravityVersion() -> String {
        let home = FileManager.default.homeDirectoryForCurrentUser
        var candidates = [
            URL(fileURLWithPath: "/Applications/Antigravity.app"),
            URL(fileURLWithPath: "/Applications/Antigravity IDE.app"),
            home.appendingPathComponent("Applications/Antigravity.app"),
            home.appendingPathComponent("Applications/Antigravity IDE.app")
        ]
        if let resolved = NSWorkspace.shared.urlForApplication(withBundleIdentifier: "com.google.antigravity") {
            candidates.insert(resolved, at: 0)
        }
        for appURL in candidates {
            if let bundle = Bundle(url: appURL),
               let value = bundle.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String,
               !value.isEmpty { return value }
        }
        return "未安装"
    }

    private static func dataDirectory() -> URL {
        let url = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Library/Application Support/Antigravity 中文助手")
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    private static func resourceURL(_ name: String, ext: String) -> URL? {
        if let url = Bundle.main.url(forResource: name, withExtension: ext) { return url }
        let cwd = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
        let repositoryRoot = cwd.lastPathComponent == "macOS" ? cwd.deletingLastPathComponent() : cwd
        let candidates = [
            cwd.appendingPathComponent("Resources/\(name).\(ext)"),
            cwd.appendingPathComponent("macOS/Resources/\(name).\(ext)"),
            cwd.appendingPathComponent("src/\(name).\(ext)"),
            cwd.appendingPathComponent("translation/\(name).\(ext)"),
            repositoryRoot.appendingPathComponent("macOS/Resources/\(name).\(ext)"),
            repositoryRoot.appendingPathComponent("src/\(name).\(ext)"),
            repositoryRoot.appendingPathComponent("translation/\(name).\(ext)")
        ]
        return candidates.first { FileManager.default.fileExists(atPath: $0.path) }
    }

    private static func loadJSON<T: Decodable>(named name: String, ext: String) -> T? {
        guard let url = resourceURL(name, ext: ext), let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONDecoder().decode(T.self, from: data)
    }

    private static func loadTranslationPack() -> [String: String] {
        let bundled = addingMacOSOverrides(to: loadJSON(named: "translation-pack", ext: "json") ?? [:])
        let bundledVersion = bundledTranslationPackVersion()
        let cachedVersion = UserDefaults.standard.string(forKey: "TranslationPackVersion") ?? ""
        let cachedURL = dataDirectory().appendingPathComponent("translation-pack.json")
        if comparePackVersions(cachedVersion, bundledVersion) == .orderedDescending,
           let data = try? Data(contentsOf: cachedURL),
           let cached = try? JSONDecoder().decode([String: String].self, from: data),
           !cached.isEmpty { return addingMacOSOverrides(to: cached) }
        return bundled
    }

    private static func bundledManifestDict() -> [String: Any] {
        guard let url = resourceURL("translation-manifest", ext: "json"),
              let data = try? Data(contentsOf: url),
              let dict = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return [:] }
        return dict
    }

    private static func bundledTranslationPackVersion() -> String {
        bundledManifestDict()["version"] as? String ?? ""
    }

    private static func effectiveAdaptedAntigravityVersion() -> String {
        let bundled = bundledManifestDict()["adaptedAntigravityVersion"] as? String ?? ""
        let cached = UserDefaults.standard.string(forKey: "AdaptedAntigravityVersion") ?? ""
        if !cached.isEmpty && (bundled.isEmpty || comparePackVersions(cached, bundled) == .orderedDescending) {
            return cached
        }
        return bundled
    }

    private static func comparePackVersions(_ left: String, _ right: String) -> ComparisonResult {
        left.compare(right, options: [.numeric, .caseInsensitive])
    }

    private static func addingMacOSOverrides(to pack: [String: String]) -> [String: String] {
        var result = pack
        let overrides = [
            "Configures how the agent tries to access files outside of its working folders.": "配置智能体尝试访问工作文件夹以外文件的方式。",
            "Controls whether terminal commands require your approval before running.": "控制终端命令在运行前是否需要你的批准。",
            "Enable Sandbox Mode (Preview)": "启用沙盒模式（预览）",
            "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "用于与 GitHub 交互的指南；当命令因智能体环境限制而失败时，请向用户请求权限。",
            "Install IDE": "安装 IDE",
            "No MCP servers installed": "未安装 MCP 服务器",
            "Outside of folders file access policy": "工作文件夹外的文件访问策略",
            "Proceed in Sandbox": "在沙盒中继续",
            "Restricts agent tools to a secure, isolated local sandbox.": "将智能体工具限制在安全、隔离的本地沙盒中。",
            "Terminal Command Auto Execution": "终端命令自动执行",
            "There was an unexpected issue setting up your account.": "设置账号时出现意外问题。",
            "Continue with different account": "使用其他账号继续",
            "Having trouble? Let us know": "遇到问题？请告诉我们",
            "There are no customizations enabled.": "当前未启用任何自定义项。",
            "Use Add MCP to browse the store, or add a custom server via the MCP config.": "使用“添加 MCP”浏览商店，或通过 MCP 配置添加自定义服务器。"
        ]
        for (english, chinese) in overrides { result[english] = chinese }
        return result
    }
}

private enum LaunchAtLogin {
    static let label = "com.cxartlab.antigravity-zh-assistant"

    static var isEnabled: Bool {
        FileManager.default.fileExists(atPath: agentURL.path)
    }

    private static var agentURL: URL {
        FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Library/LaunchAgents/\(label).plist")
    }

    static func setEnabled(_ enabled: Bool) {
        let url = agentURL
        if enabled {
            guard let executable = Bundle.main.executablePath else { return }
            let plist: [String: Any] = [
                "Label": label,
                "ProgramArguments": [executable, "--startup"],
                "RunAtLoad": true,
                "ProcessType": "Interactive"
            ]
            try? FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            (plist as NSDictionary).write(to: url, atomically: true)
            runLaunchctl(["bootstrap", "gui/\(getuid())", url.path])
        } else {
            runLaunchctl(["bootout", "gui/\(getuid())/\(label)"])
            try? FileManager.default.removeItem(at: url)
        }
    }

    private static func runLaunchctl(_ arguments: [String]) {
        let task = Process()
        task.executableURL = URL(fileURLWithPath: "/bin/launchctl")
        task.arguments = arguments
        do {
            try task.run()
            task.waitUntilExit()
        } catch { }
    }
}

private struct WindowConfigurator: NSViewRepresentable {
    let onWindowReady: (NSWindow) -> Void

    func makeNSView(context: Context) -> NSView {
        let view = NSView()
        DispatchQueue.main.async { configure(view.window) }
        return view
    }

    func updateNSView(_ view: NSView, context: Context) {
        DispatchQueue.main.async { configure(view.window) }
    }

    private func configure(_ window: NSWindow?) {
        guard let window else { return }
        let size = NSSize(width: 500, height: 550)
        if window.contentView?.frame.size != size || window.styleMask.contains(.resizable) {
            window.setContentSize(size)
            window.minSize = size
            window.maxSize = size
            window.styleMask.remove(.resizable)
            window.center()
        }
        onWindowReady(window)
    }
}

private struct ContentView: View {
    @ObservedObject var model: AppModel
    let onWindowReady: (NSWindow) -> Void

    private var infoLineText: String {
        let hitPart = model.translatedCount > 0 ? "已汉化 \(model.translatedCount) 处 · " : ""
        if model.isAntigravityNewerThanAdapted {
            return "Antigravity \(model.antigravityVersion)（超出已适配 \(model.adaptedAntigravityVersion)） · \(hitPart)待适配 \(model.unknownCount)"
        }
        return "Antigravity \(model.antigravityVersion)  ·  \(hitPart)待适配 \(model.unknownCount)"
    }

    var body: some View {
        ZStack {
            Color(red: 0.93, green: 0.94, blue: 0.96).ignoresSafeArea()
            VStack(spacing: 0) {
                Spacer().frame(height: 52)
                ZStack {
                    Circle()
                        .fill(RadialGradient(colors: [Color.cyan.opacity(0.25), .clear], center: .center, startRadius: 0, endRadius: 72))
                        .frame(width: 148, height: 158)
                        .offset(x: -32, y: -8)
                    Circle()
                        .fill(RadialGradient(colors: [Color.yellow.opacity(0.20), .clear], center: .center, startRadius: 0, endRadius: 72))
                        .frame(width: 148, height: 148)
                        .offset(x: 24, y: -22)
                    Circle()
                        .fill(RadialGradient(colors: [Color.red.opacity(0.17), .clear], center: .center, startRadius: 0, endRadius: 68))
                        .frame(width: 134, height: 144)
                        .offset(x: 54, y: -4)
                    Circle()
                        .fill(RadialGradient(colors: [Color.indigo.opacity(0.18), .clear], center: .center, startRadius: 0, endRadius: 74))
                        .frame(width: 151, height: 150)
                        .offset(x: 9, y: 37)
                    Image(nsImage: assistantIconImage())
                        .resizable()
                        .interpolation(.high)
                        .frame(width: 64, height: 64)
                }
                .frame(width: 64, height: 64)
                Text("欢迎使用 Antigravity")
                    .font(.system(size: 30, weight: .regular, design: .rounded))
                    .foregroundColor(Color(red: 0.30, green: 0.31, blue: 0.42))
                    .padding(.top, 24)
                VStack(spacing: 0) {
                    Text("汉化助手 v\(appVersion)")
                        .font(.system(size: 18, weight: .bold))
                        .foregroundColor(Color(red: 0.30, green: 0.31, blue: 0.42))
                        .padding(.top, 20)
                    Button { Task { await model.toggleLocalization() } } label: {
                        Text(model.isLocalized ? "✓  汉化已生效" : model.status)
                            .font(.system(size: 18, weight: .bold))
                            .frame(maxWidth: .infinity, minHeight: 42)
                    }
                    .buttonStyle(.borderedProminent)
                    .disabled(model.isBusy)
                    .tint(Color(red: 0.52, green: 0.18, blue: 0.93))
                    .padding(.horizontal, 28)
                    .padding(.top, 18)
                    VStack(spacing: 10) {
                        HStack(spacing: 20) {
                            Toggle("自动更新", isOn: Binding(get: { model.autoUpdate }, set: model.setAutoUpdate))
                                .frame(width: 96, alignment: .leading)
                                .help("有新版助手或新翻译词条时自动更新。")
                            Toggle("开机启动", isOn: Binding(get: { model.launchAtLogin }, set: model.setLaunchAtLogin))
                                .frame(width: 96, alignment: .leading)
                                .help("电脑开机登录时自动运行本助手。")
                        }
                        HStack(spacing: 20) {
                            Toggle("无感启动", isOn: Binding(get: { model.seamlessLaunch }, set: model.setSeamlessLaunch))
                                .frame(width: 96, alignment: .leading)
                                .help("开启后，直接点 Antigravity 官方图标打开软件就能自动变成中文，不用每次先从本助手里启动。")
                            Toggle("静默运行", isOn: Binding(get: { model.silentMode }, set: model.setSilentMode))
                                .frame(width: 96, alignment: .leading)
                                .help("开启后隐藏本窗口和下方程序坞（Dock）图标，安静在后台运行；想改设置时再打开一次本程序即可。")
                        }
                        Toggle("显示顶部菜单栏图标", isOn: Binding(get: { model.showMenuBarIcon }, set: model.setShowMenuBarIcon))
                            .frame(width: 212, alignment: .leading)
                            .help("在屏幕顶部菜单栏保留一个小图标，方便快捷调出窗口或退出助手。")
                    }
                    .toggleStyle(.checkbox)
                    .font(.system(size: 14))
                    .foregroundColor(Color(red: 0.30, green: 0.31, blue: 0.42))
                    .padding(.top, 14)
                }
                .frame(width: 344, height: 220)
                .background(Color(red: 0.925, green: 0.937, blue: 0.949))
                .clipShape(RoundedRectangle(cornerRadius: 12))
                .overlay(RoundedRectangle(cornerRadius: 12).stroke(Color.gray.opacity(0.24)))
                .padding(.top, 24)
                Text(infoLineText)
                    .font(.system(size: 13))
                    .foregroundColor(
                        model.isAntigravityNewerThanAdapted
                            ? Color(red: 0.77, green: 0.42, blue: 0.0)
                            : Color(red: 0.40, green: 0.42, blue: 0.52)
                    )
                    .padding(.top, 14)
                HStack(spacing: 14) {
                    Button("更新词典") { Task { await model.updateTranslationPackManually() } }
                        .buttonStyle(.plain)
                        .font(.system(size: 12))
                        .foregroundColor(Color(red: 0.53, green: 0.22, blue: 0.94))
                        .disabled(model.isBusy || model.isUpdatingApp)
                    if let newVer = model.availableAppVersion {
                        Button(model.isUpdatingApp ? "正在升级 v\(newVer)..." : "发现新版 v\(newVer)，点击一键升级") {
                            Task { await model.performAppSelfUpdate() }
                        }
                        .buttonStyle(.plain)
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundColor(Color(red: 0.82, green: 0.35, blue: 0.0))
                        .disabled(model.isUpdatingApp)
                    }
                }
                .padding(.top, 6)
                if !model.detail.isEmpty {
                    Text(model.detail)
                        .font(.system(size: 11))
                        .foregroundColor(Color(red: 0.40, green: 0.42, blue: 0.52))
                        .multilineTextAlignment(.center)
                        .padding(.horizontal, 28)
                        .padding(.top, 8)
                }
                Spacer()
            }
        }
        .frame(width: 500, height: 550)
        .background(WindowConfigurator(onWindowReady: onWindowReady))
    }
}

@MainActor
private final class AssistantAppDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate, ObservableObject {
    let model = AppModel()
    private weak var mainWindow: NSWindow?
    private var statusItem: NSStatusItem?
    private var didHideInitialWindow = false
    private let launchedAt = Date()
    private let startedAtLogin = CommandLine.arguments.contains("--startup")

    func applicationDidFinishLaunching(_ notification: Notification) {
        model.hasVisibleMainWindow = { [weak self] in
            self?.mainWindow?.isVisible == true
        }
        model.onSilentModeChanged = { [weak self] enabled in
            self?.applySilentMode(enabled, hideImmediately: enabled)
        }
        model.onMenuBarIconChanged = { [weak self] show in
            self?.updateStatusItemVisibility(show)
        }
        updateStatusItemVisibility(model.showMenuBarIcon)
        applySilentMode(model.silentMode, hideImmediately: model.silentMode || startedAtLogin)
        if startedAtLogin {
            Task { await model.applyLocalization(silent: true) }
        }
    }

    func attachWindow(_ window: NSWindow) {
        mainWindow = window
        window.delegate = self
        if (model.silentMode || startedAtLogin) && !didHideInitialWindow {
            didHideInitialWindow = true
            DispatchQueue.main.async { [weak self, weak window] in
                window?.orderOut(nil)
                if self?.model.silentMode == true {
                    NSApp.setActivationPolicy(.accessory)
                }
            }
        }
    }

    private func updateStatusItemVisibility(_ show: Bool) {
        if show {
            ensureStatusItem()
        } else if let existing = statusItem {
            NSStatusBar.system.removeStatusItem(existing)
            statusItem = nil
        }
    }

    private func applySilentMode(_ enabled: Bool, hideImmediately: Bool) {
        updateStatusItemVisibility(model.showMenuBarIcon)
        if enabled {
            if hideImmediately {
                mainWindow?.orderOut(nil)
                for win in NSApp.windows where win != statusItem?.button?.window {
                    win.orderOut(nil)
                }
                NSApp.setActivationPolicy(.accessory)
            }
        } else {
            NSApp.setActivationPolicy(.regular)
            showMainWindow()
        }
    }

    private func ensureStatusItem() {
        guard statusItem == nil else { return }
        let item = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        if let button = item.button {
            let icon = (assistantIconImage().copy() as? NSImage) ?? assistantIconImage()
            icon.size = NSSize(width: 18, height: 18)
            button.image = icon
            button.toolTip = appName
        }
        let menu = NSMenu()
        let openItem = NSMenuItem(title: "打开主窗口", action: #selector(showMainWindow), keyEquivalent: "")
        openItem.target = self
        menu.addItem(openItem)

        let toggleItem = NSMenuItem(title: "切换汉化 / 恢复英文", action: #selector(toggleLocalizationFromMenu), keyEquivalent: "")
        toggleItem.target = self
        menu.addItem(toggleItem)

        let hideIconItem = NSMenuItem(title: "隐藏顶部菜单栏图标", action: #selector(hideMenuBarIconFromMenu), keyEquivalent: "")
        hideIconItem.target = self
        menu.addItem(hideIconItem)

        menu.addItem(NSMenuItem.separator())

        let quitItem = NSMenuItem(title: "退出助手", action: #selector(quitFromMenu), keyEquivalent: "q")
        quitItem.target = self
        menu.addItem(quitItem)

        item.menu = menu
        statusItem = item
    }

    @objc func showMainWindow() {
        NSApp.setActivationPolicy(.regular)
        let fallback = NSApp.windows.first { win in
            win != statusItem?.button?.window && win.className != "NSStatusBarWindow"
        }
        guard let window = mainWindow ?? fallback else { return }
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    @objc private func toggleLocalizationFromMenu() {
        Task { await model.toggleLocalization() }
    }

    @objc private func hideMenuBarIconFromMenu() {
        model.setShowMenuBarIcon(false)
    }

    @objc private func quitFromMenu() {
        NSApp.terminate(nil)
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        if model.silentMode {
            sender.orderOut(nil)
            NSApp.setActivationPolicy(.accessory)
            return false
        }
        return true
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        if (model.silentMode || startedAtLogin) && Date().timeIntervalSince(launchedAt) < 2.0 {
            return false
        }
        showMainWindow()
        return true
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        !model.silentMode
    }
}

@main
@MainActor
struct AntigravityZhAssistantMacApp: App {
    @NSApplicationDelegateAdaptor(AssistantAppDelegate.self) private var delegate

    var body: some Scene {
        WindowGroup {
            ContentView(model: delegate.model, onWindowReady: { window in
                delegate.attachWindow(window)
            })
        }
        .windowStyle(.hiddenTitleBar)
    }
}
