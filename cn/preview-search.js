// Preview only. The local CLI disables native search until an editor signs in.
// Leave the hosted product and signed-in CLI completely under Mintlify's control.
(() => {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
  // Path, title, Docs breadcrumb, headings and optional API breadcrumb.
  const entries = [
    ["/overview","概览","欢迎 / 概览",[["introduction","一、什么是 Lexmount Browser"],["platform","二、平台"],["why","三、为什么选择 Lexmount Browser"],["choose-an-api","四、选择合适的 API"]]],
    ["/en/overview","Overview","Welcome / Overview",[["introduction","1. What is Lexmount Browser"],["platform","2. Platform"],["why","3. Why Lexmount Browser"],["choose-an-api","4. Choose the right API"]]],
    ["/account","账户设置","更多 / 账户设置",[["1-account-profile","一、账户资料"],["2-account-security","二、账户安全"],["1-change-or-reset-your-password","（1）更改或重置密码。"],["2-find-your-personal-debug-key","（2）查看个人调试密钥。"],["3-delete-your-account","（3）删除账号。"],["3-notifications","三、通知"],["4-rewards","四、奖励"]]],
    ["/agent/examples","示例","平台 / Browser Agent / 示例",[["1-structured-page-reading","一、结构化页面读取"],["2-one-off-summary","二、一次性摘要"],["3-ask-for-a-summary-language","三、先询问摘要语言"]]],
    ["/agent/instructions","编写任务指令","平台 / Browser Agent / 编写任务指令",[["1-separate-reusable-rules-from-per-run-input","一、将规则和每次输入分开"],["2-structure-the-instruction","二、按这个顺序写 instruction"],["3-choose-an-output-format","三、选择输出格式"],["4-validate-an-instruction-change","四、修改后如何验证"]]],
    ["/agent/integration","集成 API & SDK","平台 / Browser Agent / 集成 API & SDK",[["1-configure-credentials","一、配置项目凭据"],["2-create-and-run-page-reader","二、创建 Agent 并运行任务"],["python","（1）Python"],["nodejs","（2）Node.js"],["3-reuse-the-agent","三、读取结果并复用 Agent"],["one-off-http-request","四、通过 HTTP 创建临时任务"],["read-v2","使用 Node.js 读取 v2 运行"]],"API & SDK / Browser Agent / 集成 API & SDK"],
    ["/agent/quickstart","浏览器智能体","欢迎 / 快速入门 / Browser Agent",[["1-quickstart-run-your-first-agent","一、快速入门：运行第一个智能体"],["1-open-browser-agent","（1）打开 Browser Agent"],["2-create-page-reader","（2）创建 网页阅读示例"],["3-start-your-first-run","（3）发起第一次运行"],["4-inspect-actions-and-output","（4）查看操作与输出"],["2-after-the-tutorial","二、完成教程后"]]],
    ["/agent/reference","API & SDK 参考","平台 / Browser Agent / API & SDK 参考",[["versions","一、版本和能力"],["client","二、SDK 客户端配置"],["methods","（1）路由和方法"],["agent-input","（2）Agent 创建参数"],["agent-response","（3）Agent 响应"],["run-parameters","（4）v2 运行创建参数"],["receipt","（5）运行创建回执"],["read-the-response","（6）获取 v2 运行响应"],["action","（7）动作对象"],["pause","（8）暂停对象"],["intervention","（9）人工协助对象"],["usage","（10）用量对象"],["run-error","（11）运行错误对象"],["update","（12）更新、分页和协助完成"],["v1","（13）v1 运行参数与版本差异"],["options","（14）SDK 请求选项"],["states","（15）运行状态"],["responses","（16）响应与错误"],["task-errors","三、处理任务错误"],["errors-and-retries","四、可靠请求"],["support","五、用量和支持"],["capabilities","六、能力说明"]],"API & SDK / Browser Agent"],
    ["/agent/runs","查看和管理运行","平台 / Browser Agent / 查看和管理运行",[["1-inspect-progress","一、查看进度"],["2-preview-and-replay","二、预览与回放"],["3-pause-resume-and-cancel","三、暂停、继续和取消"],["4-understand-run-states","四、运行状态"]]],
    ["/agent","Browser Agent 概览","平台 / Browser Agent / 概览",[["1-when-to-save-an-agent","一、何时保存智能体"]]],
    ["/api/contexts","持久化上下文","API & SDK / Browser / 持久化上下文",[["1-manage-contexts","一、管理上下文"],["2-sdk-references-and-profile-guide","二、SDK 参考与配置指南"]]],
    ["/api/downloads","下载","API & SDK / Browser / 下载",[["1-retrieve-stored-files","一、获取已保存的文件"],["2-sdk-references-and-download-example","二、SDK 参考与下载示例"]]],
    ["/api/extensions","扩展","API & SDK / Browser / 扩展",[["1-upload-and-attach-extensions","一、上传并使用扩展"],["2-sdk-references-and-extension-guide","二、SDK 参考与扩展管理"]]],
    ["/api/reference","API 参考","API & SDK / API 参考",[["auth","一、API 地址与鉴权"],["references","二、接口索引"]]],
    ["/api/sdks","SDK 参考","API & SDK / SDK 参考",[["1-choose-an-sdk","一、选择 SDK"],["python-sdk","Python SDK"],["nodejs-sdk","Node.js SDK"]]],
    ["/api/sessions","Browser 会话参考","API & SDK / Browser / 会话",[["1-session-lifecycle","一、会话生命周期"],["2-contexts-and-downloads","二、上下文与下载"],["3-browser-guides","三、操作指南"]]],
    ["/api","API & SDK","API & SDK / 概览",[["choose","一、按任务选择接口"],["prepare","二、接入前准备"]]],
    ["/billing","用量与账单","更多 / 套餐与账单 / 用量与账单",[["1-view-usage-and-remaining-allowances","一、查看用量和剩余额度"],["2-payments-and-credits","二、付款与余额"],["1-buy-a-plan-or-add-on","（1）购买套餐或用量包"],["2-confirm-a-payment","（2）确认付款"],["3-credits","（3）余额"]]],
    ["/capability-faq","能力名词 FAQ","能力名词 FAQ",[["what-is-context-persistence","什么是上下文持久化？"],["what-are-custom-extensions","什么是自定义扩展？"],["what-is-a-custom-proxy","什么是自定义代理？"],["what-are-file-downloads","什么是文件下载？"],["what-is-the-official-proxy-ip-pool","什么是官方代理 IP 池？"]]],
    ["/cli-mcp","CLI & MCP","欢迎 / 快速入门 / CLI & MCP",[["cli","一、让 Agent 安装 CLI 和 Skill"],["mcp","二、ChatGPT MCP 接入"]]],
    ["/console","Dashboard 使用指南","Dashboard 使用指南",[["organizations","组织与项目 Key"],["overview","概览"],["extensions","浏览器扩展"],["credential-connections","凭据连接"],["oauth-apps","OAuth 应用"],["billing","方案与用量"],["payment","支付状态"],["credits","积分"],["profile","个人资料"],["security","账户安全"],["notifications","通知"],["referrals","邀请好友"],["star-reward","GitHub Star 奖励"],["yours","Yours 奖励"],["agents","浏览器 Agent"],["agent-editor","创建或编辑 Agent"],["agent-detail","Agent 详情"],["runs","运行记录"],["run-detail","运行详情"],["admin-users","用户管理"],["invitation-codes","邀请码"]]],
    ["/contact","联系我们","更多 / 联系我们",[]],
    ["/guides/browser-agent-takeover","人工协助","平台 / Browser Agent / 人工协助",[["enable-human-assistance","一、启用协助请求"],["assist","二、阅读请求并完成操作"],["confirm-outcome","三、确认结果并继续原运行"],["reuse-a-signed-in-context","四、复用已登录的浏览器状态"],["pause-run","五、暂停运行并接管浏览器"],["nodejs","六、Node.js v2 接管示例"]]],
    ["/guides/browser-cli","浏览器 CLI","平台 / Browser / 参考 / Browser CLI",[["install-and-authorize","一、安装并授权"],["create-inspect-and-close","二、创建、检查与关闭"],["discover-without-guessing","三、按安装版本发现能力"],["4-retry-carefully","四、谨慎重试"],["5-no-interactive-session-needed","五、不需要交互式会话时"],["6-troubleshooting","六、故障排查"]]],
    ["/guides/browser-modes","云浏览器","平台 / Browser / 入门指南",[["chromium-and-moli","一、创建浏览器会话"],["connection-model","二、连接会话"],["3-inspect-and-close-the-session","三、检查并关闭会话"],["1-check-session-details","（1）查看会话详情"],["2-close-the-connection-and-session","（2）关闭连接与会话"],["3-confirm-the-session-has-stopped","（3）确认会话已停止"],["bound-concurrency","会话限制"],["playground","在试验场体验"]]],
    ["/guides/contexts","持久化上下文","平台 / Browser / 持久化上下文",[["safe-reuse-sequence","一、安全复用步骤"],["locks-and-persistence","二、锁与持久化"],["console-contexts","三、在 Dashboard 中管理配置文件"],["4-what-is-context-persistence","四、什么是上下文持久化？"]]],
    ["/guides/credentials-and-profiles","凭据与配置文件","平台 / Browser / 示例 / 凭据与配置文件",[["credentials","一、凭据与服务地址"],["context-persistence","二、什么是上下文持久化？"]]],
    ["/guides/downloads","获取下载文件","平台 / Browser / 示例 / 获取下载文件",[["1-trigger-a-download","一、触发下载"],["2-retrieve-a-file-or-archive","二、取回文件或压缩包"],["3-clean-up","三、清理"]]],
    ["/guides/extract-content","提取 HTML、文本和链接","平台 / Browser / 示例 / 提取 HTML、文本和链接",[["already-have-a-browser-page","一、已经有浏览器页面？"],["no-interactive-session-needed","不需要交互会话？"]]],
    ["/guides/getting-started","选择接口并连接","选择接口并连接",[["choose-by-task","按任务选择入口"],["credentials","凭据与服务地址"],["first-success","第一次成功的标准"]]],
    ["/guides/interact","提交表单并验证结果","平台 / Browser / 示例 / 提交表单并验证结果",[["wait-for-the-thing-you-need","一、等待真正需要的结果"],["retry-carefully","二、谨慎重试"]]],
    ["/guides/live","实时查看与回放","平台 / Browser / 实时查看与回放",[["1-monitor-active-sessions","一、监控活动会话"],["2-review-a-recording","二、查看录像"]]],
    ["/guides/local-proxy","通过 SDK 访问本地网络","通过 SDK 访问本地网络",[["requirements","使用条件"],["nodejs-example","Node.js 示例"],["python-example","Python 示例"],["tunnel-options-and-lifecycle","隧道选项与生命周期"],["scope-and-billing","功能范围与计费"],["troubleshooting","故障排查"],["maintained-demos","现成示例脚本"]]],
    ["/guides/playwright","用 Playwright 启动第一个会话","欢迎 / 快速入门 / Playwright",[["credentials","一、获取项目凭据"],["install","二、安装依赖"],["run","三、运行模板"],["result","四、检查已完成的会话"],["expected-output","预期输出"],["cleanup","五、清理资源"]]],
    ["/guides/proxy","配置浏览器代理","平台 / Browser / 示例 / 配置浏览器代理",[["choose-one-proxy-source","一、选择一种代理来源"],["verify-the-route","二、验证实际出口"],["sdk-local-proxy","三、SDK 本地代理"],["4-what-is-the-official-proxy-ip-pool","四、什么是官方代理 IP 池？"],["5-requirements","五、使用条件"],["6-nodejs-example","六、Node.js 示例"],["7-python-example","七、Python 示例"],["8-tunnel-options-and-lifecycle","八、隧道选项与生命周期"],["9-scope-and-billing","九、功能范围与计费"],["10-troubleshooting","十、故障排查"],["11-maintained-demos","十一、现成示例脚本"]]],
    ["/guides/puppeteer","用 Puppeteer 启动第一个会话","欢迎 / 快速入门 / Puppeteer",[["credentials","一、获取项目凭据"],["install","二、安装依赖"],["run","三、运行示例"],["result","四、检查已完成的会话"],["expected-output","预期输出"],["cleanup","五、清理资源"]]],
    ["/guides/session-lifecycle","会话","平台 / Browser / 会话",[["console-sessions","一、查找会话"],["activation","二、处理激活超时"],["session-detail","三、确认资源已释放"],["live-board","实时会话看板"],["automatic-captcha-processing","自动处理验证码"]]],
    ["/guides/troubleshooting","故障排查","平台 / Browser / 故障排查",[["a-useful-report","一、如何提交有效的问题报告"],["diagnose-compatibility","二、诊断兼容性问题"],["3-what-should-i-check-if-the-cdp-connection-fails","三、CDP 连接失败时应检查什么？"]]],
    ["/identity","身份与资源","平台 / 身份与资源",[["profiles","一、配置文件（Profiles）"],["credentials","二、凭据连接"],["extensions","三、扩展"],["oauth","四、OAuth 应用"]]],
    ["/nodejs-sdk/capabilities","功能","平台 / Browser / 参考 / Node.js SDK / 功能",[["client-and-regions","一、客户端与区域"],["sessions","二、会话"],["create-options","（1）创建选项"],["automatic-captcha-processing","（2）自动验证码处理"],["read-list-targets-and-close","（3）详情、列表、targets 与关闭"],["downloads","（4）下载"],["local-proxy-tunnels","三、本地代理隧道"],["contexts","四、上下文"],["extensions","五、扩展"],["cdp-helpers-and-integrated-authentication","六、CDP 辅助方法与集成认证"],["errors-and-logs","七、错误和日志"],["browser-agent","八、Browser Agent"],["setup","（1）设置"],["run-a-task","（2）运行任务"],["reuse-a-saved-agent","（3）复用已保存的 Agent"],["manage-resources","（4）管理资源"],["recovery-and-errors","（5）恢复与错误处理"],["captcha-usage","九、自动验证码处理"]],"API & SDK / Node.js SDK / 功能"],
    ["/nodejs-sdk/examples","示例","平台 / Browser / 参考 / Node.js SDK / 示例",[["setup","一、设置"],["browser-agent","二、Browser Agent"],["browser-creation-and-connection","三、浏览器创建和连接"],["persistent-contexts","四、持久化上下文"],["extensions-and-proxies","五、扩展和代理"],["cleanup","六、清理资源"],["local-network-proxy-demo","七、本地网络代理示例"]],"API & SDK / Node.js SDK / 示例"],
    ["/nodejs-sdk/quickstart","配置 Node.js SDK","平台 / Browser / 参考 / Node.js SDK / 配置与首次运行",[["1-install","一、安装"],["2-configure-credentials","二、配置凭据"],["3-create-and-control-chromium","三、创建并控制 Chromium"],["4-create-moli","四、创建 Moli 会话"],["5-know-the-defaults","五、了解默认行为"],["6-select-a-region","六、选择地区"],["troubleshooting","七、故障排查"]],"API & SDK / Node.js SDK / 配置与首次运行"],
    ["/nodejs-sdk","概览","平台 / Browser / 参考 / Node.js SDK / 概览",[["install","一、安装"],["current-browser-names","二、浏览器名称"],["what-the-sdk-covers","三、SDK 功能"],["configuration","四、配置"],["package-and-examples","五、软件包与示例"],["quota-usage","六、额度用量"]],"API & SDK / Node.js SDK"],
    ["/organization","Lexmount Browser 组织管理","更多 / 组织管理",[["organizations","一、组织与项目"],["1-account-organization-and-project","1. 层级关系"],["2-isolation-and-sharing-at-each-level","2. 各层隔离与共享规则"],["3-create-an-organization","3. 新建组织"],["4-where-to-find-controls-in-the-dashboard","4. Dashboard 入口分布"],["transfer","5. 转交、退出与删除组织"],["members","二、成员管理"],["1-view-and-search-members","1. 查看与搜索成员"],["2-add-members","2. 添加成员"],["3-edit-permissions-or-remove-members","3. 编辑权限与移除成员"],["audit","4. 操作记录与导出 CSV"],["permissions","三、角色与权限"],["1-roles-and-how-access-is-granted","1. 角色与授权维度"],["matrix","2. 角色权限矩阵表"],["keys","四、API Key 与 Project ID"],["project-id","1. Project ID"],["project-keys","2. 项目密钥"],["personal-key","3. 个人调试密钥"],["4-compare-the-two-key-types","4. 两类密钥对比"],["5-membership-changes-and-security-practices","5. 成员变动影响与安全建议"],["faq","五、常见问题"],["1-when-should-i-create-a-new-organization","1. 什么时候需要新建组织？"],["2-how-can-a-read-write-member-who-cannot-see-project-keys-debug-an-api-or-sdk-locally","2. 具备资源读写权限的普通成员看不到「项目密钥」，如何在本地调试 API 或 SDK？"],["3-when-do-changes-to-roles-or-permissions-take-effect","3. 修改成员角色或权限后何时生效？"],["4-what-should-i-do-with-my-organizations-before-deleting-my-account","4. 注销个人账号前如何处理名下的组织？"]]],
    ["/plans","套餐与定价","更多 / 套餐与账单 / 套餐与定价",[["1-pick-a-plan","一、选择套餐"],["2-whats-included","二、套餐权益"],["1-browser-usage-and-limits","（1）浏览器用量与限制"],["2-api-allocations","（2）API 额度"],["3-browser-capabilities","（3）浏览器功能"],["3-add-ons","三、增购"],["web-fetch-request-packs","Web Fetch 加量包"],["4-custom-plans","四、定制方案"]]],
    ["/python-sdk/capabilities","功能","平台 / Browser / 参考 / Python SDK / 功能",[["client-and-regions","一、客户端与区域"],["sessions","二、会话"],["create-options","（1）创建选项"],["automatic-captcha-processing","（2）自动验证码处理"],["read-list-targets-and-close","（3）详情、列表、targets 与关闭"],["downloads","（4）下载"],["local-proxy-tunnels","三、本地代理隧道"],["contexts","四、上下文"],["extensions","五、扩展"],["cdp-helpers-and-integrated-authentication","六、CDP 辅助方法与集成认证"],["errors-and-logs","七、错误和日志"],["opt-in-quality-reporting","八、可选质量上报"],["browser-agent","九、Browser Agent"],["setup","（1）设置"],["run-a-task","（2）运行任务"],["reuse-a-saved-agent","（3）复用已保存的 Agent"],["manage-resources","（4）管理资源"],["recovery-and-errors","（5）恢复与错误处理"],["async-client","（6）异步客户端"],["captcha-usage","十、自动验证码处理"]],"API & SDK / Python SDK / 功能"],
    ["/python-sdk/examples","示例","平台 / Browser / 参考 / Python SDK / 示例",[["setup","一、设置"],["browser-agent","二、Browser Agent"],["start-here","三、从这里开始"],["persistent-state-and-extensions","四、持久性状态和扩展"],["network-region-and-connection","五、网络、区域和连接"],["runtime-shape-and-diagnostics","六、运行形态与诊断"],["safe-cleanup","七、安全清理"],["local-network-proxy-demo","八、本地网络代理示例"]],"API & SDK / Python SDK / 示例"],
    ["/python-sdk/quickstart","配置 Python SDK","平台 / Browser / 参考 / Python SDK / 配置与首次运行",[["1-install","一、安装"],["2-configure-credentials","二、配置凭据"],["3-create-and-control-chromium","三、创建并控制 Chromium"],["4-create-moli","四、创建 Moli 会话"],["5-know-the-defaults","五、了解默认行为"],["6-select-a-region","六、选择地区"],["troubleshooting","七、故障排查"]],"API & SDK / Python SDK / 配置与首次运行"],
    ["/python-sdk","概览","平台 / Browser / 参考 / Python SDK / 概览",[["current-capabilities","一、SDK 能做什么"],["quota-usage","二、额度用量"]],"API & SDK / Python SDK"],
    ["/runtime/capabilities/browser","lexmount:browser","平台 / Runtime / API 参考 / lexmount:browser",[["options","一、通用选项"],["management","二、会话管理"],["create","（1）browser.create(options?)"],["get","（2）browser.get(sessionId, options?)"],["list","（3）browser.list(options?)"],["destroy","（4）browser.destroy(sessionId, options?)"],["session-info","（5）SessionInfo"],["session","三、BrowserSession"],["get-info","（1）session.getInfo(options?)"],["targets","（2）session.targets(options?)"],["keepalive","（3）session.keepalive(options?)"],["session-destroy","（4）session.destroy(options?)"],["actions","四、页面操作"],["open-url","（1）session.openUrl(url, options?)"],["eval","（2）session.eval(expression, options?)"],["wait-selector","（3）session.waitSelector(selector, options?)"],["wait-text","（4）session.waitText(text, options?)"],["click","（5）session.click(selector, options?)"],["fill","（6）session.fill(selector, value, options?)"],["screenshot","（7）session.screenshot(options?)"],["pdf","（8）session.pdf(options?)"],["snapshot","（9）session.snapshot(options?)"],["raw","（10）session.raw(method, params?, options?)"],["errors","五、错误与清理"]],"API & SDK / Runtime / lexmount:browser"],
    ["/runtime/capabilities/env","lexmount:env","平台 / Runtime / API 参考 / lexmount:env",[["env","一、默认导出 env"],["read","（1）读取变量"],["snapshot","（2）配置与快照"],["http-handler","（3）在 HTTP handler 中读取"]],"API & SDK / Runtime / lexmount:env"],
    ["/runtime/capabilities/fetch","fetch","平台 / Runtime / API 参考 / fetch",[["fetch","一、fetch(input, init?)"],["network","（1）网络范围与请求选项"],["proxy","（2）出站代理"],["response","二、Response"],["body","正文读取方法"],["abort","三、取消与超时"],["http-service","四、创建 HTTP 服务"],["handler","（1）处理函数与参数"],["wait-until","（2）后台任务"],["lifecycle","（3）运行与生命周期"]],"API & SDK / Runtime / fetch"],
    ["/runtime/capabilities/remote/fetch","host.fetch","平台 / Runtime / API 参考 / lexmount:remote / host.fetch",[["hostfetchinput-options","一、host.fetch(input, options?)"]],"API & SDK / Runtime / lexmount:remote / host.fetch"],
    ["/runtime/capabilities/remote/fs","host.fs","平台 / Runtime / API 参考 / lexmount:remote / host.fs",[["read-file","一、host.fs.readFile(path)"],["read-text-file","二、host.fs.readTextFile(path)"],["read-dir","三、host.fs.readDir(path)"],["stat","四、host.fs.stat(path)"],["write-file","五、host.fs.writeFile(path, data, options?)"],["write-text-file","六、host.fs.writeTextFile(path, data, options?)"],["mkdir","七、host.fs.mkdir(path, options?)"],["remove","八、host.fs.remove(path, options?)"]],"API & SDK / Runtime / lexmount:remote / host.fs"],
    ["/runtime/capabilities/remote/http","host.http","平台 / Runtime / API 参考 / lexmount:remote / host.http",[["http-serve","一、host.http.serve(options)"],["http-server","二、HttpServer"]],"API & SDK / Runtime / lexmount:remote / host.http"],
    ["/runtime/capabilities/remote/process","host.process","平台 / Runtime / API 参考 / lexmount:remote / host.process",[["process-list","一、host.process.list()"],["process-get","二、host.process.get(pid)"],["process-info","三、ProcessInfo"],["exec","四、host.process.exec(command)"],["spawn","五、host.process.spawn(command)"],["kill","六、child.kill()"]],"API & SDK / Runtime / lexmount:remote / host.process"],
    ["/runtime/capabilities/remote/tcp","host.tcp","平台 / Runtime / API 参考 / lexmount:remote / host.tcp",[["tcp-connect","一、host.tcp.connect(options)"],["tcp-listen","二、host.tcp.listen(options?)"],["tcp-connection","三、TcpConnection"],["tcp-listener","四、TcpListener"]],"API & SDK / Runtime / lexmount:remote / host.tcp"],
    ["/runtime/capabilities/remote","lexmount:remote 概览","平台 / Runtime / API 参考 / lexmount:remote / 概览",[["hosts","一、主机发现"],["get-remote-hosts","（1）getRemoteHosts()"],["remote-hosts","（2）remoteHosts"],["permissions","二、客户端权限"],["errors","三、错误与资源释放"]],"API & SDK / Runtime / lexmount:remote"],
    ["/runtime/capabilities/storage/indexeddb","IndexedDB","平台 / Runtime / API 参考 / lexmount:storage / IndexedDB",[["idb-options","一、键、查询与批量读取选项"],["idb-open","二、IndexedDB.open(name, version?)"],["idb-databases","三、IndexedDB.databases()"],["idb-cmp","四、IndexedDB.cmp(first, second)"],["idb-delete-database","五、IndexedDB.deleteDatabase(name)"],["idb-database","六、IDBDatabase"],["idb-transaction","七、IDBTransaction"],["idb-request","八、IDBRequest 与 IDBOpenDBRequest"],["idb-object-store","九、IDBObjectStore"],["idb-index","十、IDBIndex"],["idb-cursor","十一、IDBCursor 与 IDBCursorWithValue"],["idb-key-range","十二、IDBKeyRange"],["idb-limits","十三、事务示例与限制"]],"API & SDK / Runtime / lexmount:storage / IndexedDB"],
    ["/runtime/capabilities/storage/kv-storage","KVStorage","平台 / Runtime / API 参考 / lexmount:storage / KVStorage",[["kv-storages","一、KVStorage.storages()"],["kv-open","二、KVStorage.open(name)"],["kv-put","三、kv.put(key, value, options?)"],["kv-get","四、kv.get(key)"],["kv-delete","五、kv.delete(key)"],["kv-list","六、kv.list(options?)"]],"API & SDK / Runtime / lexmount:storage / KVStorage"],
    ["/runtime/capabilities/storage/object-storage","ObjectStorage","平台 / Runtime / API 参考 / lexmount:storage / ObjectStorage",[["object-storages","一、ObjectStorage.storages()"],["object-open","二、ObjectStorage.open(name)"],["object-put","三、storage.put(key, body, options?)"],["object-get","四、storage.get(key, options?)"],["object-head","五、storage.head(key)"],["object-delete","六、storage.delete(keyOrKeys)"],["object-list","七、storage.list(options?)"],["object-metadata","八、StorageObject、StorageObjectBody 与 HttpMetadata"]],"API & SDK / Runtime / lexmount:storage / ObjectStorage"],
    ["/runtime/capabilities/storage","lexmount:storage 概览","平台 / Runtime / API 参考 / lexmount:storage / 概览",[["resources","一、资源与关联"],["errors","二、StorageError"]],"API & SDK / Runtime / lexmount:storage"],
    ["/runtime/capabilities","概览","平台 / Runtime / API 参考 / 概览",[["environment","一、运行环境"]],"API & SDK / Runtime"],
    ["/runtime/cli","CLI 工具","平台 / Runtime / CLI 工具",[["install","一、下载和安装"],["configure","二、配置连接"],["deploy","三、部署你的第一个项目"],["project-config","四、项目配置和文件"],["instances","五、通过 ID 管理实例"],["storage","六、管理存储和关联"],["daemon","七、连接您的计算机或服务器"],["autostart","（1）配置自动启动"],["use-client","（2）使用自己的计算机或服务器"],["update","八、版本和更新"],["help","九、帮助和解决问题"]]],
    ["/runtime/examples","示例","平台 / Runtime / 示例",[["public-http","一、发布公开 HTTP 服务"],["projects","二、多文件和图片"],["storage","三、跨执行保留数据"],["indexeddb","四、用 IndexedDB 持久保存结构化记录"],["object-storage","五、保存并提供文件下载"],["kv-storage","六、在 KV 存储中保存带 TTL 的 JSON"],["browser","七、云浏览器导航、截图与快照"],["hosts","八、发现客户端"],["debug","九、在网页中调试客户端"],["read-files-and-directories","十、读取文件与目录"],["write-a-file","十一、写入文件"],["request-a-service-on-the-clients-local-or-private-network","十二、从客户端请求本机或内网服务"],["inspect-and-execute-processes","十三、查询与执行进程"],["streaming-processes-and-stdin","流式进程与 stdin"],["connect-and-listen-over-tcp","十四、TCP 连接与监听"],["listen-for-http-on-the-client","十五、在客户端监听 HTTP"],["inspect","十六、调试实例"]]],
    ["/runtime/quickstart","Runtime 入门","平台 / Runtime / 入门指南",[["instances","一、在 Dashboard 运行"],["results","二、查看结果并重新运行"],["manage","三、停止、删除和查找实例"],["4-where-to-go-next","四、下一步"],["use-your-computer-or-server","使用自己的电脑或服务器"],["databases","数据库"],["storage-resources","存储"]]],
    ["/runtime","概览","平台 / Runtime / 概览",[["available-interfaces","一、可用入口"],["where-to-start","二、从哪里开始"],["instances-and-executions","三、实例与执行"]]],
    ["/usage","用量 API & SDK","更多 / 套餐与账单 / 用量 API & SDK",[["availability","一、发送第一条请求"],["current-usage","二、当前用量"],["historical-usage","三、历史用量"],["sdk-examples","四、SDK 示例"],["nodejs-sdk","（1）Node.js SDK"],["python-sdk","（2）Python SDK"],["errors-and-rate-limits","五、错误与限流"]],"API & SDK / 用量"],
    ["/webfetch/quickstart","入门指南","平台 / Web Fetch / 入门指南",[["authentication","一、身份验证"],["send-your-first-request","二、发送第一个请求"],["what-you-get","三、响应内容"],["when-to-use-dump-dom","四、何时使用 Dump DOM"],["optional-debug-fields","五、可选调试字段"],["next","六、相关参考"],["integration-checklist","七、集成检查清单"],["playground","八、在试验场体验"]]],
    ["/webfetch/reference/all-in-one-extract","一体化提取","平台 / Web Fetch / API 参考 / 一体化提取",[["authentication","一、身份验证"],["request-body","二、请求正文"],["fields","三、字段"],["extraction-options","四、提取选项"],["minimal-example","五、最小示例"],["response-shape","六、响应形状"],["reuse-an-existing-dom_id","七、重用已有的 `dom_id`"],["enable-trace","八、启用 Trace"],["return-raw-dom","九、返回原始 DOM"],["debug-mode","十、调试模式"],["field-types-and-optional-output","十一、字段类型和可选输出"],["json-output","十二、Web Extract 自定义 JSON 输出"]],"API & SDK / Web Fetch / 一体化提取"],
    ["/webfetch/reference/common-errors","常见错误","平台 / Web Fetch / 常见错误",[["authentication","一、身份验证"],["http-status-guide","二、HTTP 状态码"],["error-response-shapes","三、错误响应格式"],["frequent-cases","四、常见情况"],["credentials-and-project-id","（1）凭据与 Project ID"],["quota-or-regional-restriction","（2）额度或区域限制"],["invalid-input","（3）输入无效"],["template-or-content-failures","（4）模板或内容错误"],["fetch-failures-and-timeouts","（5）抓取失败或超时"],["snapshot-failures","（6）快照错误"],["recommended-debug-flow","五、建议排查顺序"]],"API & SDK / Web Fetch / 常见错误"],
    ["/webfetch/reference/dump-dom","Dump DOM","平台 / Web Fetch / API 参考 / Dump DOM",[["authentication","一、身份验证"],["request-body","二、请求正文"],["fields","三、字段"],["engine-behavior","四、引擎行为"],["basic-example","五、基本示例"],["response-fields","六、响应字段"],["filter-script--style","七、过滤脚本 / 样式"],["reuse-dom_id","八、重新使用 `dom_id`"],["snapshot-reuse-and-response-checks","九、快照重用和响应检查"]],"API & SDK / Web Fetch / Dump DOM"],
    ["/webfetch","Web Fetch","平台 / Web Fetch / 概览",[["what-it-covers","一、主要能力"],["authentication","二、身份验证"],["start-here","三、从哪里开始"],["typical-workflow","四、常见流程"],["common-output-fields","五、常见输出字段"],["integration-scope-and-usage","六、集成范围与用量"]]],
    ["/webextract","Web Extract","平台 / Web Extract / 概览",[["try-an-example","一、运行示例"],["define-the-output","二、定义输出"],["integrate","三、接入 Web Extract"],["page-source","四、选择页面来源"]]],
    ["/webextract/quickstart","Web Extract 入门指南","平台 / Web Extract / 入门指南",[["playground","一、在试验场体验"],["authentication","二、准备凭据"],["send-your-first-request","三、发送第一个请求"],["read-the-result","四、读取结果"]]],
    ["/webextract/reference/extract","Web Extract API","平台 / Web Extract / 提取 API",[["authentication","一、接口与请求头"],["request-fields","二、请求字段"],["article-list","三、提取文章列表"],["response","四、读取响应"],["snapshot-reuse","五、复用 DOM 快照"]],"API & SDK / Web Extract / 提取 API"],
    ["/webextract/reference/common-errors","Web Extract 常见错误","平台 / Web Extract / 常见错误",[["check-response","一、检查响应"],["check-schema","二、检查 Schema"],["check-source","三、检查网页内容"]],"API & SDK / Web Extract / 常见错误"],
    ["/en/account","Account Settings","More / Account Settings",[["1-account-profile","1. Account Profile"],["2-account-security","2. Account security"],["1-change-or-reset-your-password","(1) Change or reset your password."],["2-find-your-personal-debug-key","(2) Find your personal debug key."],["3-delete-your-account","(3) Delete your account."],["3-notifications","3. Notifications"],["4-rewards","4. Rewards"]]],
    ["/en/agent/examples","Examples","Platform / Browser Agent / Examples",[["1-structured-page-reading","1. Structured page reading"],["2-one-off-summary","2. One-off summary"],["3-ask-for-a-summary-language","3. Ask for a summary language"]]],
    ["/en/agent/instructions","Write task instructions","Platform / Browser Agent / Write task instructions",[["1-separate-reusable-rules-from-per-run-input","1. Separate reusable rules from per-run input"],["2-structure-the-instruction","2. Structure the instruction"],["3-choose-an-output-format","3. Choose an output format"],["4-validate-an-instruction-change","4. Validate an instruction change"]]],
    ["/en/agent/integration","Integrate with the API and SDK","Platform / Browser Agent / Integrate with the API and SDK",[["1-configure-credentials","1. Configure project credentials"],["2-create-and-run-page-reader","2. Create an Agent and run the task"],["python","(1) Python"],["nodejs","(2) Node.js"],["3-reuse-the-agent","3. Read the result and reuse the Agent"],["one-off-http-request","4. Create an ad-hoc task with HTTP"],["read-v2","Read a v2 Run from Node.js"]],"API & SDK / Browser Agent / Integrate with the API and SDK"],
    ["/en/agent/quickstart","Browser Agents","Welcome / Quick start / Browser Agents",[["1-quickstart-run-your-first-agent","1. Quickstart: run your first Agent"],["1-open-browser-agent","(1) Open Browser Agent"],["2-create-page-reader","(2) Create Page reader"],["3-start-your-first-run","(3) Start your first Run"],["4-inspect-actions-and-output","(4) Inspect actions and output"],["2-after-the-tutorial","2. After the tutorial"]]],
    ["/en/agent/reference","API and SDK reference","Platform / Browser Agent / API and SDK reference",[["versions","1. Versions and capabilities"],["client","2. SDK client configuration"],["methods","(1) Routes and methods"],["agent-input","(2) Agent creation parameters"],["agent-response","(3) Agent response"],["run-parameters","(4) v2 Run creation parameters"],["receipt","(5) Run creation receipt"],["read-the-response","(6) GET v2 Run response"],["action","(7) Action object"],["pause","(8) Pause object"],["intervention","(9) Intervention object"],["usage","(10) Usage object"],["run-error","(11) RunError object"],["update","(12) Update, pagination and assistance completion"],["v1","(13) v1 Run parameters and version differences"],["options","(14) SDK request options"],["states","(15) States"],["responses","(16) Responses and errors"],["task-errors","3. Handle task errors"],["errors-and-retries","4. Reliable requests"],["support","5. Usage and support"],["capabilities","6. Capability notes"]],"API & SDK / Browser Agent"],
    ["/en/agent/runs","View and manage Runs","Platform / Browser Agent / View and manage Runs",[["1-inspect-progress","1. Inspect progress"],["2-preview-and-replay","2. Preview and replay"],["3-pause-resume-and-cancel","3. Pause, resume, and cancel"],["4-understand-run-states","4. Understand Run states"]]],
    ["/en/agent","Browser Agent Overview","Platform / Browser Agent / Overview",[["1-when-to-save-an-agent","1. When to save an Agent"]]],
    ["/en/api/contexts","Persistent contexts","API & SDK / Browser / Persistent contexts",[["1-manage-contexts","1. Manage contexts"],["2-sdk-references-and-profile-guide","2. SDK references and profile guide"]]],
    ["/en/api/downloads","Downloads","API & SDK / Browser / Downloads",[["1-retrieve-stored-files","1. Retrieve stored files"],["2-sdk-references-and-download-example","2. SDK references and download example"]]],
    ["/en/api/extensions","Extensions","API & SDK / Browser / Extensions",[["1-upload-and-attach-extensions","1. Upload and attach extensions"],["2-sdk-references-and-extension-guide","2. SDK references and extension guide"]]],
    ["/en/api/reference","API reference","API & SDK / API reference",[["auth","1. API base URL and authentication"],["references","2. Reference index"]]],
    ["/en/api/sdks","SDK reference","API & SDK / SDK reference",[["1-choose-an-sdk","1. Choose an SDK"],["python-sdk","Python SDK"],["nodejs-sdk","Node.js SDK"]]],
    ["/en/api/sessions","Browser session reference","API & SDK / Browser / Sessions",[["1-session-lifecycle","1. Session lifecycle"],["2-contexts-and-downloads","2. Contexts and downloads"],["3-browser-guides","3. Browser guides"]]],
    ["/en/api","APIs & SDKs","API & SDK / Overview",[["choose","1. Choose by task"],["prepare","2. Before you connect"]]],
    ["/en/billing","Usage & billing","More / Plans and billing / Usage & billing",[["1-view-usage-and-remaining-allowances","1. View usage and remaining allowances"],["2-payments-and-credits","2. Payments and credits"],["1-buy-a-plan-or-add-on","(1) Buy a plan or add-on"],["2-confirm-a-payment","(2) Confirm a payment"],["3-credits","(3) Credits"]]],
    ["/en/capability-faq","Capability FAQ","Capability FAQ",[["what-is-context-persistence","What is context persistence?"],["what-are-custom-extensions","What are custom extensions?"],["what-is-a-custom-proxy","What is a custom proxy?"],["what-are-file-downloads","What are file downloads?"],["what-is-the-official-proxy-ip-pool","What is the official proxy IP pool?"]]],
    ["/en/cli-mcp","CLI & MCP","Welcome / Quick start / CLI & MCP",[["cli","1. Let your agent install the CLI and Skills"],["mcp","2. Connect through ChatGPT MCP"]]],
    ["/en/console","Dashboard guide","Dashboard guide",[["organizations","Organizations and project keys"],["overview","Overview"],["extensions","Browser extensions"],["credential-connections","Credential connections"],["oauth-apps","OAuth applications"],["billing","Plan & Usage"],["payment","Payment status"],["credits","Credits"],["profile","Profile"],["security","Account security"],["notifications","Notifications"],["referrals","Invite friends"],["star-reward","GitHub Star reward"],["yours","Yours reward"],["agents","Browser Agents"],["agent-editor","Create or edit an agent"],["agent-detail","Agent details"],["runs","Runs"],["run-detail","Run details"],["admin-users","User administration"],["invitation-codes","Invitation codes"]]],
    ["/en/contact","Contact Us","More / Contact Us",[]],
    ["/en/guides/browser-agent-takeover","Human in the loop","Platform / Browser Agent / Human in the loop",[["enable-human-assistance","1. Enable help requests"],["assist","2. Read the request and do the work"],["confirm-outcome","3. Confirm the outcome and continue the same Run"],["reuse-a-signed-in-context","4. Reuse authenticated browser state"],["pause-run","5. Pause a Run and take control"],["nodejs","6. Node.js v2 takeover example"]]],
    ["/en/guides/browser-cli","Browser CLI","Platform / Browsers / Reference / Browser CLI",[["install-and-authorize","1. Install and authorize"],["create-inspect-and-close","2. Create, inspect, and close"],["discover-without-guessing","3. Discover without guessing"],["4-retry-carefully","4. Retry carefully"],["5-no-interactive-session-needed","5. No interactive session needed?"],["6-troubleshooting","6. Troubleshooting"]]],
    ["/en/guides/browser-modes","Browsers","Platform / Browsers / Getting started",[["chromium-and-moli","1. Create a browser session"],["connection-model","2. Connect to a session"],["3-inspect-and-close-the-session","3. Inspect and close the session"],["1-check-session-details","(1) Check session details"],["2-close-the-connection-and-session","(2) Close the connection and session"],["3-confirm-the-session-has-stopped","(3) Confirm the session has stopped"],["bound-concurrency","Session limits"],["playground","Try in the Playground"]]],
    ["/en/guides/contexts","Persistent contexts","Platform / Browsers / Persistent contexts",[["safe-reuse-sequence","1. Safe reuse sequence"],["locks-and-persistence","2. Locks and persistence"],["console-contexts","3. Manage Profiles in the Dashboard"],["4-what-is-context-persistence","4. What is context persistence?"]]],
    ["/en/guides/credentials-and-profiles","Credentials and profiles","Platform / Browsers / Examples / Credentials and profiles",[["credentials","1. Credentials and service address"],["context-persistence","2. What is context persistence?"]]],
    ["/en/guides/downloads","Retrieve downloaded files","Platform / Browsers / Examples / Retrieve downloaded files",[["1-trigger-a-download","1. Trigger a download"],["2-retrieve-a-file-or-archive","2. Retrieve a file or archive"],["3-clean-up","3. Clean up"]]],
    ["/en/guides/extract-content","Extract HTML, text, and links","Platform / Browsers / Examples / Extract HTML, text, and links",[["already-have-a-browser-page","1. Already have a browser page?"],["no-interactive-session-needed","No interactive session needed?"]]],
    ["/en/guides/getting-started","Choose an interface and connect","Choose an interface and connect",[["choose-by-task","Choose by task"],["credentials","Credentials and service address"],["first-success","First success"]]],
    ["/en/guides/interact","Submit a form and verify the result","Platform / Browsers / Examples / Submit a form and verify the result",[["wait-for-the-thing-you-need","1. Wait for the thing you need"],["retry-carefully","2. Retry carefully"]]],
    ["/en/guides/live","Live view and replay","Platform / Browsers / Live view and replay",[["1-monitor-active-sessions","1. Monitor active sessions"],["2-review-a-recording","2. Review a recording"]]],
    ["/en/guides/local-proxy","Access local networks with the SDK","Access local networks with the SDK",[["requirements","Requirements"],["nodejs-example","Node.js Example"],["python-example","Python Example"],["tunnel-options-and-lifecycle","Tunnel Options and Lifecycle"],["scope-and-billing","Scope and Billing"],["troubleshooting","Troubleshooting"],["maintained-demos","Maintained Demos"]]],
    ["/en/guides/playwright","Start your first session with Playwright","Welcome / Quick start / Playwright",[["credentials","1. Get your credentials"],["install","2. Install dependencies"],["run","3. Run a template"],["result","4. Inspect the completed session"],["expected-output","Expected output"],["cleanup","5. Cleanup"]]],
    ["/en/guides/proxy","Configure a browser proxy","Platform / Browsers / Examples / Configure a browser proxy",[["choose-one-proxy-source","1. Choose one proxy source"],["verify-the-route","2. Verify the route"],["sdk-local-proxy","3. SDK Local Proxy"],["4-what-is-the-official-proxy-ip-pool","4. What is the official proxy IP pool?"],["5-requirements","5. Requirements"],["6-nodejs-example","6. Node.js Example"],["7-python-example","7. Python Example"],["8-tunnel-options-and-lifecycle","8. Tunnel Options and Lifecycle"],["9-scope-and-billing","9. Scope and Billing"],["10-troubleshooting","10. Troubleshooting"],["11-maintained-demos","11. Maintained Demos"]]],
    ["/en/guides/puppeteer","Start your first session with Puppeteer","Welcome / Quick start / Puppeteer",[["credentials","1. Get your credentials"],["install","2. Install dependencies"],["run","3. Run the example"],["result","4. Inspect the completed session"],["expected-output","Expected output"],["cleanup","5. Cleanup"]]],
    ["/en/guides/session-lifecycle","Sessions","Platform / Browsers / Sessions",[["console-sessions","1. Find a session"],["activation","2. Handle an activation timeout"],["session-detail","3. Verify cleanup"],["live-board","Live session board"],["automatic-captcha-processing","Automatic CAPTCHA processing"]]],
    ["/en/guides/troubleshooting","Troubleshooting","Platform / Browsers / Troubleshooting",[["a-useful-report","1. A useful report"],["diagnose-compatibility","2. Diagnose compatibility"],["3-what-should-i-check-if-the-cdp-connection-fails","3. What should I check if the CDP connection fails?"]]],
    ["/en/identity","Identity","Platform / Identity",[["profiles","1. Profiles"],["credentials","2. Credential connections"],["extensions","3. Extensions"],["oauth","4. OAuth applications"]]],
    ["/en/nodejs-sdk/capabilities","Capabilities","Platform / Browsers / Reference / Node.js SDK / Capabilities",[["client-and-regions","1. Client and regions"],["sessions","2. Sessions"],["create-options","(1) Create options"],["automatic-captcha-processing","(2) Automatic CAPTCHA processing"],["read-list-targets-and-close","(3) Read, list, targets, and close"],["downloads","(4) Downloads"],["local-proxy-tunnels","3. Local Proxy Tunnels"],["contexts","4. Contexts"],["extensions","5. Extensions"],["cdp-helpers-and-integrated-authentication","6. CDP helpers and integrated authentication"],["errors-and-logs","7. Errors and logs"],["browser-agent","8. Browser Agent"],["setup","(1) Setup"],["run-a-task","(2) Run a task"],["reuse-a-saved-agent","(3) Reuse a saved Agent"],["manage-resources","(4) Manage resources"],["recovery-and-errors","(5) Recovery and errors"],["captcha-usage","9. Automatic CAPTCHA processing"]],"API & SDK / Node.js SDK / Capabilities"],
    ["/en/nodejs-sdk/examples","Examples","Platform / Browsers / Reference / Node.js SDK / Examples",[["setup","1. Setup"],["browser-agent","2. Browser Agent"],["browser-creation-and-connection","3. Browser creation and connection"],["persistent-contexts","4. Persistent contexts"],["extensions-and-proxies","5. Extensions and proxies"],["cleanup","6. Cleanup"],["local-network-proxy-demo","7. Local Network Proxy Demo"]],"API & SDK / Node.js SDK / Examples"],
    ["/en/nodejs-sdk/quickstart","Set up the Node.js SDK","Platform / Browsers / Reference / Node.js SDK / Setup and first run",[["1-install","1. Install"],["2-configure-credentials","2. Configure credentials"],["3-create-and-control-chromium","3. Create and control Chromium"],["4-create-moli","4. Create Moli"],["5-know-the-defaults","5. Know the defaults"],["6-select-a-region","6. Select a region"],["troubleshooting","7. Troubleshooting"]],"API & SDK / Node.js SDK / Setup and first run"],
    ["/en/nodejs-sdk","Overview","Platform / Browsers / Reference / Node.js SDK / Overview",[["install","1. Install"],["current-browser-names","2. Current browser names"],["what-the-sdk-covers","3. What the SDK covers"],["configuration","4. Configuration"],["package-and-examples","5. Package and examples"],["quota-usage","6. Quota usage"]],"API & SDK / Node.js SDK"],
    ["/en/organization","Lexmount Browser organization management","More / Organization",[["organizations","1. Organizations and projects"],["1-account-organization-and-project","1. Account, organization, and project"],["2-isolation-and-sharing-at-each-level","2. Isolation and sharing at each level"],["3-create-an-organization","3. Create an organization"],["4-where-to-find-controls-in-the-dashboard","4. Where to find controls in the Dashboard"],["transfer","5. Transfer ownership, leave, or delete an organization"],["members","2. Manage members"],["1-view-and-search-members","1. View and search members"],["2-add-members","2. Add members"],["3-edit-permissions-or-remove-members","3. Edit permissions or remove members"],["audit","4. View audit logs and export CSV"],["permissions","3. Roles and permissions"],["1-roles-and-how-access-is-granted","1. Roles and how access is granted"],["matrix","2. Role permissions matrix"],["keys","4. API Key and Project ID"],["project-id","1. Project ID"],["project-keys","2. Project keys"],["personal-key","3. Personal debug keys"],["4-compare-the-two-key-types","4. Compare the two key types"],["5-membership-changes-and-security-practices","5. Membership changes and security practices"],["faq","5. Frequently asked questions"],["1-when-should-i-create-a-new-organization","1. When should I create a new organization?"],["2-how-can-a-read-write-member-who-cannot-see-project-keys-debug-an-api-or-sdk-locally","2. How can a read-write member who cannot see project keys debug an API or SDK locally?"],["3-when-do-changes-to-roles-or-permissions-take-effect","3. When do changes to roles or permissions take effect?"],["4-what-should-i-do-with-my-organizations-before-deleting-my-account","4. What should I do with my organizations before deleting my account?"]]],
    ["/en/plans","Plans & pricing","More / Plans and billing / Plans & pricing",[["1-pick-a-plan","1. Pick a plan"],["2-whats-included","2. What’s included"],["1-browser-usage-and-limits","(1) Browser usage and limits"],["2-api-allocations","(2) API allocations"],["3-browser-capabilities","(3) Browser capabilities"],["3-add-ons","3. Add-ons"],["web-fetch-request-packs","Web Fetch request packs"],["4-custom-plans","4. Custom plans"]]],
    ["/en/python-sdk/capabilities","Capabilities","Platform / Browsers / Reference / Python SDK / Capabilities",[["client-and-regions","1. Client and regions"],["sessions","2. Sessions"],["create-options","(1) Create options"],["automatic-captcha-processing","(2) Automatic CAPTCHA processing"],["read-list-targets-and-close","(3) Read, list, targets, and close"],["downloads","(4) Downloads"],["local-proxy-tunnels","3. Local Proxy Tunnels"],["contexts","4. Contexts"],["extensions","5. Extensions"],["cdp-helpers-and-integrated-authentication","6. CDP helpers and integrated authentication"],["errors-and-logs","7. Errors and logs"],["opt-in-quality-reporting","8. Opt-in quality reporting"],["browser-agent","9. Browser Agent"],["setup","(1) Setup"],["run-a-task","(2) Run a task"],["reuse-a-saved-agent","(3) Reuse a saved Agent"],["manage-resources","(4) Manage resources"],["recovery-and-errors","(5) Recovery and errors"],["async-client","(6) Async client"],["captcha-usage","10. Automatic CAPTCHA processing"]],"API & SDK / Python SDK / Capabilities"],
    ["/en/python-sdk/examples","Examples","Platform / Browsers / Reference / Python SDK / Examples",[["setup","1. Setup"],["browser-agent","2. Browser Agent"],["start-here","3. Start here"],["persistent-state-and-extensions","4. Persistent state and extensions"],["network-region-and-connection","5. Network, region, and connection"],["runtime-shape-and-diagnostics","6. Runtime shape and diagnostics"],["safe-cleanup","7. Safe cleanup"],["local-network-proxy-demo","8. Local Network Proxy Demo"]],"API & SDK / Python SDK / Examples"],
    ["/en/python-sdk/quickstart","Set up the Python SDK","Platform / Browsers / Reference / Python SDK / Setup and first run",[["1-install","1. Install"],["2-configure-credentials","2. Configure credentials"],["3-create-and-control-chromium","3. Create and control Chromium"],["4-create-moli","4. Create Moli"],["5-know-the-defaults","5. Know the defaults"],["6-select-a-region","6. Select a region"],["troubleshooting","7. Troubleshooting"]],"API & SDK / Python SDK / Setup and first run"],
    ["/en/python-sdk","Overview","Platform / Browsers / Reference / Python SDK / Overview",[["current-capabilities","1. What the SDK can do"],["quota-usage","2. Quota usage"]],"API & SDK / Python SDK"],
    ["/en/runtime/capabilities/browser","lexmount:browser","Platform / Runtime / API Reference / lexmount:browser",[["options","1. Shared options"],["management","2. Session management"],["create","(1) browser.create(options?)"],["get","(2) browser.get(sessionId, options?)"],["list","(3) browser.list(options?)"],["destroy","(4) browser.destroy(sessionId, options?)"],["session-info","(5) SessionInfo"],["session","3. BrowserSession"],["get-info","(1) session.getInfo(options?)"],["targets","(2) session.targets(options?)"],["keepalive","(3) session.keepalive(options?)"],["session-destroy","(4) session.destroy(options?)"],["actions","4. Page actions"],["open-url","(1) session.openUrl(url, options?)"],["eval","(2) session.eval(expression, options?)"],["wait-selector","(3) session.waitSelector(selector, options?)"],["wait-text","(4) session.waitText(text, options?)"],["click","(5) session.click(selector, options?)"],["fill","(6) session.fill(selector, value, options?)"],["screenshot","(7) session.screenshot(options?)"],["pdf","(8) session.pdf(options?)"],["snapshot","(9) session.snapshot(options?)"],["raw","(10) session.raw(method, params?, options?)"],["errors","5. Errors and cleanup"]],"API & SDK / Runtime / lexmount:browser"],
    ["/en/runtime/capabilities/env","lexmount:env","Platform / Runtime / API Reference / lexmount:env",[["env","1. Default export env"],["read","(1) Read a variable"],["snapshot","(2) Configuration and snapshots"],["http-handler","(3) Read from an HTTP handler"]],"API & SDK / Runtime / lexmount:env"],
    ["/en/runtime/capabilities/fetch","fetch","Platform / Runtime / API Reference / fetch",[["fetch","1. fetch(input, init?)"],["network","(1) Network scope and request options"],["proxy","(2) Outbound proxy"],["response","2. Response"],["body","Body methods"],["abort","3. Cancellation and timeouts"],["http-service","4. Create an HTTP service"],["handler","(1) Handler and parameters"],["wait-until","(2) Background work"],["lifecycle","(3) Run and lifecycle"]],"API & SDK / Runtime / fetch"],
    ["/en/runtime/capabilities/remote/fetch","host.fetch","Platform / Runtime / API Reference / lexmount:remote / host.fetch",[["hostfetchinput-options","1. host.fetch(input, options?)"]],"API & SDK / Runtime / lexmount:remote / host.fetch"],
    ["/en/runtime/capabilities/remote/fs","host.fs","Platform / Runtime / API Reference / lexmount:remote / host.fs",[["read-file","1. host.fs.readFile(path)"],["read-text-file","2. host.fs.readTextFile(path)"],["read-dir","3. host.fs.readDir(path)"],["stat","4. host.fs.stat(path)"],["write-file","5. host.fs.writeFile(path, data, options?)"],["write-text-file","6. host.fs.writeTextFile(path, data, options?)"],["mkdir","7. host.fs.mkdir(path, options?)"],["remove","8. host.fs.remove(path, options?)"]],"API & SDK / Runtime / lexmount:remote / host.fs"],
    ["/en/runtime/capabilities/remote/http","host.http","Platform / Runtime / API Reference / lexmount:remote / host.http",[["http-serve","1. host.http.serve(options)"],["http-server","2. HttpServer"]],"API & SDK / Runtime / lexmount:remote / host.http"],
    ["/en/runtime/capabilities/remote/process","host.process","Platform / Runtime / API Reference / lexmount:remote / host.process",[["process-list","1. host.process.list()"],["process-get","2. host.process.get(pid)"],["process-info","3. ProcessInfo"],["exec","4. host.process.exec(command)"],["spawn","5. host.process.spawn(command)"],["kill","6. child.kill()"]],"API & SDK / Runtime / lexmount:remote / host.process"],
    ["/en/runtime/capabilities/remote/tcp","host.tcp","Platform / Runtime / API Reference / lexmount:remote / host.tcp",[["tcp-connect","1. host.tcp.connect(options)"],["tcp-listen","2. host.tcp.listen(options?)"],["tcp-connection","3. TcpConnection"],["tcp-listener","4. TcpListener"]],"API & SDK / Runtime / lexmount:remote / host.tcp"],
    ["/en/runtime/capabilities/remote","lexmount:remote overview","Platform / Runtime / API Reference / lexmount:remote / Overview",[["hosts","1. Host discovery"],["get-remote-hosts","(1) getRemoteHosts()"],["remote-hosts","(2) remoteHosts"],["permissions","2. Client permissions"],["errors","3. Errors and resource release"]],"API & SDK / Runtime / lexmount:remote"],
    ["/en/runtime/capabilities/storage/indexeddb","IndexedDB","Platform / Runtime / API Reference / lexmount:storage / IndexedDB",[["idb-options","1. Keys, queries, and batch read options"],["idb-open","2. IndexedDB.open(name, version?)"],["idb-databases","3. IndexedDB.databases()"],["idb-cmp","4. IndexedDB.cmp(first, second)"],["idb-delete-database","5. IndexedDB.deleteDatabase(name)"],["idb-database","6. IDBDatabase"],["idb-transaction","7. IDBTransaction"],["idb-request","8. IDBRequest and IDBOpenDBRequest"],["idb-object-store","9. IDBObjectStore"],["idb-index","10. IDBIndex"],["idb-cursor","11. IDBCursor and IDBCursorWithValue"],["idb-key-range","12. IDBKeyRange"],["idb-limits","13. Transaction example and limits"]],"API & SDK / Runtime / lexmount:storage / IndexedDB"],
    ["/en/runtime/capabilities/storage/kv-storage","KVStorage","Platform / Runtime / API Reference / lexmount:storage / KVStorage",[["kv-storages","1. KVStorage.storages()"],["kv-open","2. KVStorage.open(name)"],["kv-put","3. kv.put(key, value, options?)"],["kv-get","4. kv.get(key)"],["kv-delete","5. kv.delete(key)"],["kv-list","6. kv.list(options?)"]],"API & SDK / Runtime / lexmount:storage / KVStorage"],
    ["/en/runtime/capabilities/storage/object-storage","ObjectStorage","Platform / Runtime / API Reference / lexmount:storage / ObjectStorage",[["object-storages","1. ObjectStorage.storages()"],["object-open","2. ObjectStorage.open(name)"],["object-put","3. storage.put(key, body, options?)"],["object-get","4. storage.get(key, options?)"],["object-head","5. storage.head(key)"],["object-delete","6. storage.delete(keyOrKeys)"],["object-list","7. storage.list(options?)"],["object-metadata","8. StorageObject, StorageObjectBody, and HttpMetadata"]],"API & SDK / Runtime / lexmount:storage / ObjectStorage"],
    ["/en/runtime/capabilities/storage","lexmount:storage overview","Platform / Runtime / API Reference / lexmount:storage / Overview",[["resources","1. Resources and associations"],["errors","2. StorageError"]],"API & SDK / Runtime / lexmount:storage"],
    ["/en/runtime/capabilities","Overview","Platform / Runtime / API Reference / Overview",[["environment","1. Execution environment"]],"API & SDK / Runtime"],
    ["/en/runtime/cli","CLI Tools","Platform / Runtime / CLI Tools",[["install","1. Download and install"],["configure","2. Configure the connection"],["deploy","3. Deploy your first project"],["project-config","4. Project configuration and files"],["instances","5. Manage instances by ID"],["storage","6. Manage storage and associations"],["daemon","7. Connect your computer or server"],["autostart","(1) Configure automatic startup"],["use-client","(2) Use your own computer or server"],["update","8. Version and updates"],["help","9. Help and troubleshooting"]]],
    ["/en/runtime/examples","Examples","Platform / Runtime / Examples",[["public-http","1. Publish a public HTTP service"],["projects","2. Multiple files and images"],["storage","3. Keep data across runs"],["indexeddb","4. Persist structured records with IndexedDB"],["object-storage","5. Store and serve a file"],["kv-storage","6. Save JSON with a TTL in KV storage"],["browser","7. Cloud browser navigation, screenshots, and snapshots"],["hosts","8. Discover clients"],["debug","9. Debug a client in Dashboard"],["read-files-and-directories","10. Read files and directories"],["write-a-file","11. Write a file"],["request-a-service-on-the-clients-local-or-private-network","12. Request a service on the client's local or private network"],["inspect-and-execute-processes","13. Inspect and execute processes"],["streaming-processes-and-stdin","Streaming processes and stdin"],["connect-and-listen-over-tcp","14. Connect and listen over TCP"],["listen-for-http-on-the-client","15. Listen for HTTP on the client"],["inspect","16. Debug an instance"]]],
    ["/en/runtime/quickstart","Quick start","Platform / Runtime / Getting started",[["instances","1. Run in the Dashboard"],["results","2. Inspect results and run again"],["manage","3. Stop, delete, and find instances"],["4-where-to-go-next","4. Where to go next"],["use-your-computer-or-server","Use your computer or server"],["databases","Databases"],["storage-resources","Storage"]]],
    ["/en/runtime","Overview","Platform / Runtime / Overview",[["available-interfaces","1. Available interfaces"],["where-to-start","2. Where to start"],["instances-and-executions","3. Instances and executions"]]],
    ["/en/usage","Usage API and SDKs","More / Plans and billing / Usage API and SDKs",[["availability","1. Make your first request"],["current-usage","2. Current usage"],["historical-usage","3. Historical usage"],["sdk-examples","4. SDK examples"],["nodejs-sdk","(1) Node.js SDK"],["python-sdk","(2) Python SDK"],["errors-and-rate-limits","5. Errors and rate limits"]],"API & SDK / Usage"],
    ["/en/webfetch/quickstart","Getting started","Platform / Web Fetch / Getting started",[["authentication","1. Authentication"],["send-your-first-request","2. Send Your First Request"],["what-you-get","3. What You Get"],["when-to-use-dump-dom","4. When To Use Dump DOM"],["optional-debug-fields","5. Optional Debug Fields"],["next","6. Related references"],["integration-checklist","7. Integration Checklist"],["playground","8. Try in the Playground"]]],
    ["/en/webfetch/reference/all-in-one-extract","All-in-One Extract","Platform / Web Fetch / API Reference / All-in-One Extract",[["authentication","1. Authentication"],["request-body","2. Request Body"],["fields","3. Fields"],["extraction-options","4. Extraction Options"],["minimal-example","5. Minimal Example"],["response-shape","6. Response Shape"],["reuse-an-existing-dom_id","7. Reuse an Existing `dom_id`"],["enable-trace","8. Enable Trace"],["return-raw-dom","9. Return Raw DOM"],["debug-mode","10. Debug Mode"],["field-types-and-optional-output","11. Field Types and Optional Output"],["json-output","12. Web Extract custom JSON output"]],"API & SDK / Web Fetch / All-in-One Extract"],
    ["/en/webfetch/reference/common-errors","Common Errors","Platform / Web Fetch / Common Errors",[["authentication","1. Authentication"],["http-status-guide","2. HTTP Status Guide"],["error-response-shapes","3. Error Response Shapes"],["frequent-cases","4. Frequent Cases"],["credentials-and-project-id","(1) Credentials and Project ID"],["quota-or-regional-restriction","(2) Quota or regional restriction"],["invalid-input","(3) Invalid input"],["template-or-content-failures","(4) Template or content failures"],["fetch-failures-and-timeouts","(5) Fetch failures and timeouts"],["snapshot-failures","(6) Snapshot failures"],["recommended-debug-flow","5. Recommended Debug Flow"]],"API & SDK / Web Fetch / Common Errors"],
    ["/en/webfetch/reference/dump-dom","Dump DOM","Platform / Web Fetch / API Reference / Dump DOM",[["authentication","1. Authentication"],["request-body","2. Request Body"],["fields","3. Fields"],["engine-behavior","4. Engine Behavior"],["basic-example","5. Basic Example"],["response-fields","6. Response Fields"],["filter-script--style","7. Filter `script` / `style`"],["reuse-dom_id","8. Reuse `dom_id`"],["snapshot-reuse-and-response-checks","9. Snapshot Reuse and Response Checks"]],"API & SDK / Web Fetch / Dump DOM"],
    ["/en/webfetch","Web Fetch","Platform / Web Fetch / Overview",[["what-it-covers","1. What It Covers"],["authentication","2. Authentication"],["start-here","3. Start Here"],["typical-workflow","4. Typical Workflow"],["common-output-fields","5. Common Output Fields"],["integration-scope-and-usage","6. Integration Scope and Usage"]]],
    ["/en/webextract","Web Extract","Platform / Web Extract / Overview",[["try-an-example","1. Try an example"],["define-the-output","2. Define the output"],["integrate","3. Integrate Web Extract"],["page-source","4. Choose a page source"]]],
    ["/en/webextract/quickstart","Getting started with Web Extract","Platform / Web Extract / Getting started",[["playground","1. Try it in the Playground"],["authentication","2. Get credentials"],["send-your-first-request","3. Send the first request"],["read-the-result","4. Read the result"]]],
    ["/en/webextract/reference/extract","Web Extract API","Platform / Web Extract / Extract API",[["authentication","1. Endpoint and headers"],["request-fields","2. Request fields"],["article-list","3. Extract a list of articles"],["response","4. Read the response"],["snapshot-reuse","5. Reuse a DOM snapshot"]],"API & SDK / Web Extract / Extract API"],
    ["/en/webextract/reference/common-errors","Common Web Extract errors","Platform / Web Extract / Common errors",[["check-response","1. Check the response"],["check-schema","2. Check the schema"],["check-source","3. Check the source page"]],"API & SDK / Web Extract / Common errors"],
  ];
  const selector = '[role="dialog"][data-search-item="dialog"]';
  const words = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  function mount(dialog, previous, from, submitted) {
    const en = location.pathname.startsWith('/en/');
    const prefix = en ? '/en' : '';
    const box = document.createElement('section');
    box.className = 'lex-search';
    box.innerHTML = `<div class="lex-search-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/>
      </svg>
      <input type="search" placeholder="Search docs" aria-label="Search documentation"
          role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="true" aria-controls="lex-matches">
      <button type="button" aria-label="Close search">
        <kbd>Esc</kbd>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6"/>
        </svg>
      </button></div>
      <p role="status"></p><div id="lex-matches" role="listbox" aria-label="Search results"></div>`;
    if (!en) {
      box.querySelector('input').placeholder = '搜索文档';
      box.querySelector('input').setAttribute('aria-label', '搜索文档');
      box.querySelector('button').setAttribute('aria-label', '关闭搜索');
      box.querySelector('[role="listbox"]').setAttribute('aria-label', '搜索结果');
    }
    dialog.dataset.previewSearch = '';
    dialog.append(box);
    const input = box.querySelector('input');
    const results = box.querySelector('[role="listbox"]');
    const status = box.querySelector('[role="status"]');
    input.value = previous?.value || from.searchParams.get('search') || '';
    let active;
    function move(index) {
      const total = results.children.length;
      if (!total) return;
      results.children[active]?.setAttribute('aria-selected','false');
      active = (index + total) % total;
      const current = results.children[active];
      current.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', current.id);
      current.scrollIntoView({block:'nearest'});
    }
    function update() {
      results.replaceChildren();
      input.removeAttribute('aria-activedescendant');
      const query = words(input.value);
      const matches = [];
      const terms = query.split(' ');
      const inApi = /^\/api(?:\/|$)/.test(location.pathname.slice(prefix.length));
      // Only an empty field should show the entire index.
      const candidates = !query && input.value.trim() ? [] : entries;
      for (const [path, title, docsTrail, headings, apiTrail] of candidates) {
        if (path.startsWith('/en/') !== en) continue;
        const useAlias = inApi && apiTrail;
        const trail = useAlias ? apiTrail : docsTrail;
        const key = words(title + ' ' + path + ' ' + trail);
        const section = query && headings.find(([id, text]) => terms.every(t => words(text).includes(t)));
        const page = terms.every(t => key.includes(t));
        if (!page && !section) continue;
        const rank = words(trail.split(' / ').at(-1)) === query ? 0 :
          words(title).includes(query) ? 1 : page ? 2 : 3;
        const href = useAlias ? prefix + '/api' + path.slice(prefix.length) : path;
        matches.push({rank, title, href: page ? href : href + '#' + section[0],
          detail: page ? trail : section[1]});
      }
      matches.sort((a,b) => a.rank - b.rank);
      if (!en) {
        status.textContent = !matches.length ? '未找到匹配的页面或标题，请换个关键词。' :
          query ? '共 ' + matches.length + ' 条结果' : '页面和标题';
      } else status.textContent = matches.length ?
        (query ? matches.length + (matches.length === 1 ? ' result' : ' results') : 'Pages and headings') :
        'No pages or headings found. Try another search.';
      for (const {title, href, detail} of matches) {
        const link = document.createElement('a');
        link.id = 'lex-match-' + results.childElementCount;
        link.setAttribute('role', 'option');
        link.href = href;
        link.tabIndex = -1;
        const label = document.createElement('small');
        label.textContent = detail;
        link.append(title, label);
        results.append(link);
      }
      results.scrollTop = 0;
      move(0);
    }
    input.addEventListener('input', update);
    input.addEventListener('keydown', e => {
      if (e.isComposing || !['Enter','ArrowDown','ArrowUp'].includes(e.key)) return;
      e.stopPropagation();
      e.preventDefault();
      if (!results.childElementCount) return;
      if (e.key === 'Enter') results.children[active]?.click();
      else move(active + (e.key === 'ArrowDown' ? 1 : -1));
    });
    function close() {
      dialog.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape', code:'Escape', bubbles:true, cancelable:true}));
    }
    box.querySelector('button').addEventListener('click', close);
    results.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      close();
      if (link.pathname === location.pathname && link.hash) {
        event.preventDefault();
        location.hash = link.hash;
        requestAnimationFrame(() => document.getElementById(link.hash.slice(1))?.scrollIntoView());
      }
    });
    update();
    input.focus({preventScroll:true});
    if (previous?.value) input.setSelectionRange(previous.selectionStart, previous.selectionEnd);
    // During handoff the native search can replace an existing chapter fragment
    // with its partial query. Keep a cancelled search on the same chapter.
    if (from.hash) {
      const closed = new MutationObserver(() => {
        if (dialog.isConnected) return;
        closed.disconnect();
        if (from.pathname === location.pathname && !location.hash) {
          history.replaceState(history.state, '', location.pathname + location.search + from.hash);
        }
      });
      closed.observe(document.body, {childList: true, subtree: true});
      results.addEventListener('click', () => closed.disconnect(), {once: true});
    }
    if (submitted && submitted === input.value.trim()) results.children[active]?.click();
  }

  // The CLI briefly focuses a working input before showing its sign-in notice.
  // Swap on that DOM change, before the next keystroke, preserving edits and paste.
  let cancel;
  function onOpen() {
    cancel?.();
    const from = new URL(location.href);
    let previous, submitted;
    // A paste followed by Enter can finish before the fallback appears.
    // Observe only. A signed-in instance continues to handle its own events.
    function rememberSubmit(e) {
      submitted = e.key === 'Enter' && !e.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey
        ? e.target.value.trim() : undefined;
    }
    const observer = new MutationObserver(check);
    const timer = setTimeout(stop, 3500);
    function stop() {
      observer.disconnect();
      clearTimeout(timer);
      previous?.removeEventListener('keydown', rememberSubmit);
      if (cancel === stop) cancel = undefined;
    }
    function check() {
      const dialog = document.querySelector(selector);
      if (!dialog) {
        if (previous) stop();
        return;
      }
      if (dialog.hasAttribute('data-preview-search')) return stop();
      if (!previous) {
        previous = dialog.querySelector('input');
        previous?.addEventListener('keydown', rememberSubmit);
      }
      if (/mint login.+(?:activate search|启用搜索)/i.test(dialog.textContent)) {
        stop();
        mount(dialog, previous, from, submitted);
      }
    }
    cancel = stop;
    observer.observe(document.body, {childList: true, subtree: true});
    check();
  }
  if (new URLSearchParams(location.search).has('search')) onOpen();
  document.addEventListener('click', e => {
    if (e.target.closest('#search-bar-entry, #search-bar-entry-mobile')) onOpen();
  }, true);
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') onOpen();
  }, true);
})();
