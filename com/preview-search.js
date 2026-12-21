// Preview only. The local CLI disables native search until an editor signs in.
// Leave the hosted product and signed-in CLI completely under Mintlify's control.
(() => {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
  // Path, title, Docs breadcrumb, headings and optional API breadcrumb.
  const entries = [
    ["/overview","Overview","Welcome / Overview",[["introduction","1. What is Lexmount Browser"],["platform","2. Platform"],["why","3. Why Lexmount Browser"],["choose-an-api","4. Choose the right API"]]],
    ["/agent/reference","API and SDK reference","Platform / Browser Agent / API and SDK reference",[["versions","1. Versions and capabilities"],["client","2. SDK client configuration"],["methods","(1) Routes and methods"],["agent-input","(2) Agent creation parameters"],["agent-response","(3) Agent response"],["run-parameters","(4) v2 Run creation parameters"],["receipt","(5) Run creation receipt"],["read-the-response","(6) GET v2 Run response"],["action","(7) Action object"],["pause","(8) Pause object"],["intervention","(9) Intervention object"],["usage","(10) Usage object"],["run-error","(11) RunError object"],["update","(12) Update, pagination and assistance completion"],["v1","(13) v1 Run parameters and version differences"],["options","(14) SDK request options"],["states","(15) States"],["responses","(16) Responses and errors"],["task-errors","3. Handle task errors"],["errors-and-retries","4. Reliable requests"],["support","5. Usage and support"],["capabilities","6. Capability notes"]],"APIs & SDKs / Browser Agent"],
    ["/api/reference","API reference","APIs & SDKs / API reference",[["auth","1. API base URL and authentication"],["references","2. Reference index"]]],
    ["/api","APIs & SDKs","APIs & SDKs / Overview",[["choose","1. Choose by task"],["prepare","2. Before you connect"]]],
    ["/guides/local-proxy","Access local networks with the SDK","Access local networks with the SDK",[["requirements","Requirements"],["nodejs-example","Node.js Example"],["python-example","Python Example"],["tunnel-options-and-lifecycle","Tunnel Options and Lifecycle"],["scope-and-billing","Scope and Billing"],["troubleshooting","Troubleshooting"],["maintained-demos","Maintained Demos"]]],
    ["/account","Account Settings","More / Account Settings",[["1-account-profile","1. Account Profile"],["2-account-security","2. Account security"],["1-change-or-reset-your-password","(1) Change or reset your password."],["2-find-your-personal-debug-key","(2) Find your personal debug key."],["3-delete-your-account","(3) Delete your account."],["3-notifications","3. Notifications"],["4-rewards","4. Rewards"]]],
    ["/webfetch/reference/all-in-one-extract","All-in-One Extract","Platform / Web Fetch / API Reference / All-in-One Extract",[["authentication","1. Authentication"],["request-body","2. Request Body"],["fields","3. Fields"],["extraction-options","4. Extraction Options"],["minimal-example","5. Minimal Example"],["response-shape","6. Response Shape"],["reuse-an-existing-dom_id","7. Reuse an Existing dom_id"],["enable-trace","8. Enable Trace"],["return-raw-dom","9. Return Raw DOM"],["debug-mode","10. Debug Mode"],["field-types-and-optional-output","11. Field Types and Optional Output"],["json-output","12. Web Extract custom JSON output"]],"APIs & SDKs / Web Fetch"],
    ["/agent","Browser Agent Overview","Platform / Browser Agent / Overview",[["1-when-to-save-an-agent","1. When to save an Agent"]]],
    ["/agent/quickstart","Browser Agents","Welcome / Quick start / Browser Agents",[["1-quickstart-run-your-first-agent","1. Quickstart: run your first Agent"],["1-open-browser-agent","(1) Open Browser Agent"],["2-create-page-reader","(2) Create Page reader"],["3-start-your-first-run","(3) Start your first Run"],["4-inspect-actions-and-output","(4) Inspect actions and output"],["2-after-the-tutorial","2. After the tutorial"]]],
    ["/guides/browser-cli","Browser CLI","Platform / Browsers / Reference / Browser CLI",[["install-and-authorize","1. Install and authorize"],["create-inspect-and-close","2. Create, inspect, and close"],["discover-without-guessing","3. Discover without guessing"],["4-retry-carefully","4. Retry carefully"],["5-no-interactive-session-needed","5. No interactive session needed?"],["6-troubleshooting","6. Troubleshooting"]]],
    ["/api/sessions","Browser session reference","APIs & SDKs / Browser / Sessions",[["1-session-lifecycle","1. Session lifecycle"],["2-contexts-and-downloads","2. Contexts and downloads"],["3-browser-guides","3. Browser guides"]]],
    ["/guides/browser-modes","Browsers","Platform / Browsers / Getting started",[["chromium-and-moli","1. Create a browser session"],["connection-model","2. Connect to a session"],["3-inspect-and-close-the-session","3. Inspect and close the session"],["1-check-session-details","(1) Check session details"],["2-close-the-connection-and-session","(2) Close the connection and session"],["3-confirm-the-session-has-stopped","(3) Confirm the session has stopped"],["bound-concurrency","Session limits"],["playground","Try in the Playground"]]],
    ["/cli-mcp","CLI & MCP","Welcome / Quick start / CLI & MCP",[["cli","1. Let your agent install the CLI and Skills"],["mcp","2. Connect through ChatGPT MCP"]]],
    ["/runtime/cli","CLI Tools","Platform / Runtime / CLI Tools",[["install","1. Download and install"],["configure","2. Configure the connection"],["deploy","3. Deploy your first project"],["project-config","4. Project configuration and files"],["instances","5. Manage instances by ID"],["storage","6. Manage storage and associations"],["daemon","7. Connect your computer or server"],["autostart","(1) Configure automatic startup"],["use-client","(2) Use your own computer or server"],["update","8. Version and updates"],["help","9. Help and troubleshooting"]]],
    ["/nodejs-sdk/capabilities","Capabilities","Platform / Browsers / Reference / Node.js SDK / Capabilities",[["client-and-regions","1. Client and regions"],["sessions","2. Sessions"],["create-options","(1) Create options"],["automatic-captcha-processing","(2) Automatic CAPTCHA processing"],["read-list-targets-and-close","(3) Read, list, targets, and close"],["downloads","(4) Downloads"],["local-proxy-tunnels","3. Local Proxy Tunnels"],["contexts","4. Contexts"],["extensions","5. Extensions"],["cdp-helpers-and-integrated-authentication","6. CDP helpers and integrated authentication"],["errors-and-logs","7. Errors and logs"],["browser-agent","8. Browser Agent"],["setup","(1) Setup"],["run-a-task","(2) Run a task"],["reuse-a-saved-agent","(3) Reuse a saved Agent"],["manage-resources","(4) Manage resources"],["recovery-and-errors","(5) Recovery and errors"],["captcha-usage","9. Automatic CAPTCHA processing"]],"APIs & SDKs / Node.js SDK / Capabilities"],
    ["/python-sdk/capabilities","Capabilities","Platform / Browsers / Reference / Python SDK / Capabilities",[["client-and-regions","1. Client and regions"],["sessions","2. Sessions"],["create-options","(1) Create options"],["automatic-captcha-processing","(2) Automatic CAPTCHA processing"],["read-list-targets-and-close","(3) Read, list, targets, and close"],["downloads","(4) Downloads"],["local-proxy-tunnels","3. Local Proxy Tunnels"],["contexts","4. Contexts"],["extensions","5. Extensions"],["cdp-helpers-and-integrated-authentication","6. CDP helpers and integrated authentication"],["errors-and-logs","7. Errors and logs"],["opt-in-quality-reporting","8. Opt-in quality reporting"],["browser-agent","9. Browser Agent"],["setup","(1) Setup"],["run-a-task","(2) Run a task"],["reuse-a-saved-agent","(3) Reuse a saved Agent"],["manage-resources","(4) Manage resources"],["recovery-and-errors","(5) Recovery and errors"],["async-client","(6) Async client"],["captcha-usage","10. Automatic CAPTCHA processing"]],"APIs & SDKs / Python SDK / Capabilities"],
    ["/capability-faq","Capability FAQ","Capability FAQ",[["what-is-context-persistence","What is context persistence?"],["what-are-custom-extensions","What are custom extensions?"],["what-is-a-custom-proxy","What is a custom proxy?"],["what-are-file-downloads","What are file downloads?"],["what-is-the-official-proxy-ip-pool","What is the official proxy IP pool?"]]],
    ["/guides/getting-started","Choose an interface and connect","Choose an interface and connect",[["choose-by-task","Choose by task"],["credentials","Credentials and service address"],["first-success","First success"]]],
    ["/webfetch/reference/common-errors","Common Errors","Platform / Web Fetch / Common Errors",[["authentication","1. Authentication"],["http-status-guide","2. HTTP Status Guide"],["error-response-shapes","3. Error Response Shapes"],["frequent-cases","4. Frequent Cases"],["credentials-and-project-id","(1) Credentials and Project ID"],["quota-or-regional-restriction","(2) Quota or regional restriction"],["invalid-input","(3) Invalid input"],["template-or-content-failures","(4) Template or content failures"],["fetch-failures-and-timeouts","(5) Fetch failures and timeouts"],["snapshot-failures","(6) Snapshot failures"],["recommended-debug-flow","5. Recommended Debug Flow"]],"APIs & SDKs / Web Fetch / Common errors"],
    ["/guides/proxy","Configure a browser proxy","Platform / Browsers / Examples / Configure a browser proxy",[["choose-one-proxy-source","1. Choose one proxy source"],["verify-the-route","2. Verify the route"],["sdk-local-proxy","3. SDK Local Proxy"],["4-what-is-the-official-proxy-ip-pool","4. What is the official proxy IP pool?"],["5-requirements","5. Requirements"],["6-nodejs-example","6. Node.js Example"],["7-python-example","7. Python Example"],["8-tunnel-options-and-lifecycle","8. Tunnel Options and Lifecycle"],["9-scope-and-billing","9. Scope and Billing"],["10-troubleshooting","10. Troubleshooting"],["11-maintained-demos","11. Maintained Demos"]]],
    ["/contact","Contact Us","More / Contact Us",[]],
    ["/guides/credentials-and-profiles","Credentials and profiles","Platform / Browsers / Examples / Credentials and profiles",[["credentials","1. Credentials and service address"],["context-persistence","2. What is context persistence?"]]],
    ["/console","Dashboard guide","Dashboard guide",[["organizations","Organizations and project keys"],["overview","Overview"],["extensions","Browser extensions"],["credential-connections","Credential connections"],["oauth-apps","OAuth applications"],["billing","Plan & Usage"],["payment","Payment status"],["credits","Credits"],["profile","Profile"],["security","Account security"],["notifications","Notifications"],["referrals","Invite friends"],["star-reward","GitHub Star reward"],["yours","Yours reward"],["agents","Browser Agents"],["agent-editor","Create or edit an agent"],["agent-detail","Agent details"],["runs","Runs"],["run-detail","Run details"],["admin-users","User administration"],["invitation-codes","Invitation codes"]]],
    ["/api/downloads","Downloads","APIs & SDKs / Browser / Downloads",[["1-retrieve-stored-files","1. Retrieve stored files"],["2-sdk-references-and-download-example","2. SDK references and download example"]]],
    ["/webfetch/reference/dump-dom","Dump DOM","Platform / Web Fetch / API Reference / Dump DOM",[["authentication","1. Authentication"],["request-body","2. Request Body"],["fields","3. Fields"],["engine-behavior","4. Engine Behavior"],["basic-example","5. Basic Example"],["response-fields","6. Response Fields"],["filter-script--style","7. Filter script / style"],["reuse-dom_id","8. Reuse dom_id"],["snapshot-reuse-and-response-checks","9. Snapshot Reuse and Response Checks"]],"APIs & SDKs / Web Fetch / Dump DOM"],
    ["/agent/examples","Examples","Platform / Browser Agent / Examples",[["1-structured-page-reading","1. Structured page reading"],["2-one-off-summary","2. One-off summary"],["3-ask-for-a-summary-language","3. Ask for a summary language"]]],
    ["/nodejs-sdk/examples","Examples","Platform / Browsers / Reference / Node.js SDK / Examples",[["setup","1. Setup"],["browser-agent","2. Browser Agent"],["browser-creation-and-connection","3. Browser creation and connection"],["persistent-contexts","4. Persistent contexts"],["extensions-and-proxies","5. Extensions and proxies"],["cleanup","6. Cleanup"],["local-network-proxy-demo","7. Local Network Proxy Demo"]],"APIs & SDKs / Node.js SDK / Examples"],
    ["/python-sdk/examples","Examples","Platform / Browsers / Reference / Python SDK / Examples",[["setup","1. Setup"],["browser-agent","2. Browser Agent"],["start-here","3. Start here"],["persistent-state-and-extensions","4. Persistent state and extensions"],["network-region-and-connection","5. Network, region, and connection"],["runtime-shape-and-diagnostics","6. Runtime shape and diagnostics"],["safe-cleanup","7. Safe cleanup"],["local-network-proxy-demo","8. Local Network Proxy Demo"]],"APIs & SDKs / Python SDK / Examples"],
    ["/runtime/examples","Examples","Platform / Runtime / Examples",[["public-http","1. Publish a public HTTP service"],["projects","2. Multiple files and images"],["storage","3. Keep data across runs"],["indexeddb","4. Persist structured records with IndexedDB"],["object-storage","5. Store and serve a file"],["kv-storage","6. Save JSON with a TTL in KV storage"],["browser","7. Cloud browser navigation, screenshots, and snapshots"],["hosts","8. Discover clients"],["debug","9. Debug a client in Dashboard"],["read-files-and-directories","10. Read files and directories"],["write-a-file","11. Write a file"],["request-a-service-on-the-clients-local-or-private-network","12. Request a service on the client’s local or private network"],["inspect-and-execute-processes","13. Inspect and execute processes"],["streaming-processes-and-stdin","Streaming processes and stdin"],["connect-and-listen-over-tcp","14. Connect and listen over TCP"],["listen-for-http-on-the-client","15. Listen for HTTP on the client"],["inspect","16. Debug an instance"]]],
    ["/api/extensions","Extensions","APIs & SDKs / Browser / Extensions",[["1-upload-and-attach-extensions","1. Upload and attach extensions"],["2-sdk-references-and-extension-guide","2. SDK references and extension guide"]]],
    ["/guides/extract-content","Extract HTML, text, and links","Platform / Browsers / Examples / Extract HTML, text, and links",[["already-have-a-browser-page","1. Already have a browser page?"],["no-interactive-session-needed","No interactive session needed?"]]],
    ["/webfetch/quickstart","Getting started","Platform / Web Fetch / Getting started",[["authentication","1. Authentication"],["send-your-first-request","2. Send Your First Request"],["what-you-get","3. What You Get"],["when-to-use-dump-dom","4. When To Use Dump DOM"],["optional-debug-fields","5. Optional Debug Fields"],["next","6. Related references"],["integration-checklist","7. Integration Checklist"],["playground","8. Try in the Playground"]]],
    ["/guides/browser-agent-takeover","Human in the loop","Platform / Browser Agent / Human in the loop",[["enable-human-assistance","1. Enable help requests"],["assist","2. Read the request and do the work"],["confirm-outcome","3. Confirm the outcome and continue the same Run"],["reuse-a-signed-in-context","4. Reuse authenticated browser state"],["pause-run","5. Pause a Run and take control"],["nodejs","6. Node.js v2 takeover example"]]],
    ["/identity","Identity","Platform / Identity",[["profiles","1. Profiles"],["credentials","2. Credential connections"],["extensions","3. Extensions"],["oauth","4. OAuth applications"]]],
    ["/runtime/capabilities/storage/indexeddb","IndexedDB","Platform / Runtime / API Reference / lexmount:storage / IndexedDB",[["idb-options","1. Keys, queries, and batch read options"],["idb-open","2. IndexedDB.open(name, version?)"],["idb-databases","3. IndexedDB.databases()"],["idb-cmp","4. IndexedDB.cmp(first, second)"],["idb-delete-database","5. IndexedDB.deleteDatabase(name)"],["idb-database","6. IDBDatabase"],["idb-transaction","7. IDBTransaction"],["idb-request","8. IDBRequest and IDBOpenDBRequest"],["idb-object-store","9. IDBObjectStore"],["idb-index","10. IDBIndex"],["idb-cursor","11. IDBCursor and IDBCursorWithValue"],["idb-key-range","12. IDBKeyRange"],["idb-limits","13. Transaction example and limits"]],"APIs & SDKs / Runtime / lexmount:storage / IndexedDB"],
    ["/agent/integration","Integrate with the API and SDK","Platform / Browser Agent / Integrate with the API and SDK",[["1-configure-credentials","1. Configure project credentials"],["2-create-and-run-page-reader","2. Create an Agent and run the task"],["python","(1) Python"],["nodejs","(2) Node.js"],["3-reuse-the-agent","3. Read the result and reuse the Agent"],["one-off-http-request","4. Create an ad-hoc task with HTTP"],["read-v2","Read a v2 Run from Node.js"]],"APIs & SDKs / Browser Agent / API and SDK integration"],
    ["/runtime/capabilities/storage/kv-storage","KVStorage","Platform / Runtime / API Reference / lexmount:storage / KVStorage",[["kv-storages","1. KVStorage.storages()"],["kv-open","2. KVStorage.open(name)"],["kv-put","3. kv.put(key, value, options?)"],["kv-get","4. kv.get(key)"],["kv-delete","5. kv.delete(key)"],["kv-list","6. kv.list(options?)"]],"APIs & SDKs / Runtime / lexmount:storage / KVStorage"],
    ["/organization","Lexmount Browser organization management","More / Organization",[["organizations","1. Organizations and projects"],["1-account-organization-and-project","1. Account, organization, and project"],["2-isolation-and-sharing-at-each-level","2. Isolation and sharing at each level"],["3-create-an-organization","3. Create an organization"],["4-where-to-find-controls-in-the-dashboard","4. Where to find controls in the Dashboard"],["transfer","5. Transfer ownership, leave, or delete an organization"],["members","2. Manage members"],["1-view-and-search-members","1. View and search members"],["2-add-members","2. Add members"],["3-edit-permissions-or-remove-members","3. Edit permissions or remove members"],["audit","4. View audit logs and export CSV"],["permissions","3. Roles and permissions"],["1-roles-and-how-access-is-granted","1. Roles and how access is granted"],["matrix","2. Role permissions matrix"],["keys","4. API Key and Project ID"],["project-id","1. Project ID"],["project-keys","2. Project keys"],["personal-key","3. Personal debug keys"],["4-compare-the-two-key-types","4. Compare the two key types"],["5-membership-changes-and-security-practices","5. Membership changes and security practices"],["faq","5. Frequently asked questions"],["1-when-should-i-create-a-new-organization","1. When should I create a new organization?"],["2-how-can-a-read-write-member-who-cannot-see-project-keys-debug-an-api-or-sdk-locally","2. How can a read-write member who cannot see project keys debug an API or SDK locally?"],["3-when-do-changes-to-roles-or-permissions-take-effect","3. When do changes to roles or permissions take effect?"],["4-what-should-i-do-with-my-organizations-before-deleting-my-account","4. What should I do with my organizations before deleting my account?"]]],
    ["/guides/live","Live view and replay","Platform / Browsers / Live view and replay",[["1-monitor-active-sessions","1. Monitor active sessions"],["2-review-a-recording","2. Review a recording"]]],
    ["/runtime/capabilities/storage/object-storage","ObjectStorage","Platform / Runtime / API Reference / lexmount:storage / ObjectStorage",[["object-storages","1. ObjectStorage.storages()"],["object-open","2. ObjectStorage.open(name)"],["object-put","3. storage.put(key, body, options?)"],["object-get","4. storage.get(key, options?)"],["object-head","5. storage.head(key)"],["object-delete","6. storage.delete(keyOrKeys)"],["object-list","7. storage.list(options?)"],["object-metadata","8. StorageObject, StorageObjectBody, and HttpMetadata"]],"APIs & SDKs / Runtime / lexmount:storage / ObjectStorage"],
    ["/nodejs-sdk","Overview","Platform / Browsers / Reference / Node.js SDK / Overview",[["install","1. Install"],["current-browser-names","2. Current browser names"],["what-the-sdk-covers","3. What the SDK covers"],["configuration","4. Configuration"],["package-and-examples","5. Package and examples"],["quota-usage","6. Quota usage"]],"APIs & SDKs / Node.js SDK"],
    ["/python-sdk","Overview","Platform / Browsers / Reference / Python SDK / Overview",[["current-capabilities","1. What the SDK can do"],["quota-usage","2. Quota usage"]],"APIs & SDKs / Python SDK"],
    ["/runtime/capabilities","Overview","Platform / Runtime / API Reference / Overview",[["environment","1. Execution environment"]],"APIs & SDKs / Runtime"],
    ["/runtime","Overview","Platform / Runtime / Overview",[["available-interfaces","1. Available interfaces"],["where-to-start","2. Where to start"],["instances-and-executions","3. Instances and executions"]]],
    ["/api/contexts","Persistent contexts","APIs & SDKs / Browser / Persistent contexts",[["1-manage-contexts","1. Manage contexts"],["2-sdk-references-and-profile-guide","2. SDK references and profile guide"]]],
    ["/guides/contexts","Persistent contexts","Platform / Browsers / Persistent contexts",[["safe-reuse-sequence","1. Safe reuse sequence"],["locks-and-persistence","2. Locks and persistence"],["console-contexts","3. Manage Profiles in the Dashboard"],["4-what-is-context-persistence","4. What is context persistence?"]]],
    ["/plans","Plans & pricing","More / Plans and billing / Plans & pricing",[["1-pick-a-plan","1. Pick a plan"],["2-whats-included","2. What’s included"],["1-browser-usage-and-limits","(1) Browser usage and limits"],["2-api-allocations","(2) API allocations"],["3-browser-capabilities","(3) Browser capabilities"],["3-add-ons","3. Add-ons"],["web-fetch-request-packs","Web Fetch request packs"],["official-proxy-traffic","Official proxy traffic"],["4-custom-plans","4. Custom plans"]]],
    ["/websearch/quickstart","Quick Start","Platform / Web Search / Getting started",[["get-credentials","1. Get credentials"],["search-the-web","2. Search the web"],["set-language-region-and-domains","3. Set language, region, and domains"],["set-a-time-budget","4. Set a time budget"],["playground","5. Try in the Playground"]]],
    ["/runtime/quickstart","Quick start","Platform / Runtime / Getting started",[["instances","1. Run in the Dashboard"],["results","2. Inspect results and run again"],["manage","3. Stop, delete, and find instances"],["4-where-to-go-next","4. Where to go next"],["use-your-computer-or-server","Use your computer or server"],["databases","Databases"],["storage-resources","Storage"]]],
    ["/guides/downloads","Retrieve downloaded files","Platform / Browsers / Examples / Retrieve downloaded files",[["1-trigger-a-download","1. Trigger a download"],["2-retrieve-a-file-or-archive","2. Retrieve a file or archive"],["3-clean-up","3. Clean up"]]],
    ["/api/sdks","SDK reference","APIs & SDKs / SDK reference",[["1-choose-an-sdk","1. Choose an SDK"],["python-sdk","Python SDK"],["nodejs-sdk","Node.js SDK"]]],
    ["/websearch/reference/search","Search API","Platform / Web Search / Search API",[["request-body","1. Request body"],["request-fields","2. Request fields"],["domain-filters","3. Domain filters"],["complete-curl-example","4. Complete cURL example"],["time-budget-and-result-count","5. Time budget and result count"],["response","6. Response"],["complete-response-example","(1) Complete response example"],["top-level-fields","(2) Top-level fields"],["http-and-search-status","(3) HTTP and search status"],["web-results","(4) Web results"],["request-errors","7. Request errors"]],"APIs & SDKs / Web Search"],
    ["/guides/session-lifecycle","Sessions","Platform / Browsers / Sessions",[["console-sessions","1. Find a session"],["activation","2. Handle an activation timeout"],["session-detail","3. Verify cleanup"],["live-board","Live session board"],["automatic-captcha-processing","Automatic CAPTCHA processing"]]],
    ["/nodejs-sdk/quickstart","Set up the Node.js SDK","Platform / Browsers / Reference / Node.js SDK / Setup and first run",[["1-install","1. Install"],["2-configure-credentials","2. Configure credentials"],["3-create-and-control-chromium","3. Create and control Chromium"],["4-create-moli","4. Create Moli"],["5-know-the-defaults","5. Know the defaults"],["6-select-a-region","6. Select a region"],["troubleshooting","7. Troubleshooting"]],"APIs & SDKs / Node.js SDK / Setup and first run"],
    ["/python-sdk/quickstart","Set up the Python SDK","Platform / Browsers / Reference / Python SDK / Setup and first run",[["1-install","1. Install"],["2-configure-credentials","2. Configure credentials"],["3-create-and-control-chromium","3. Create and control Chromium"],["4-create-moli","4. Create Moli"],["5-know-the-defaults","5. Know the defaults"],["6-select-a-region","6. Select a region"],["troubleshooting","7. Troubleshooting"]],"APIs & SDKs / Python SDK / Setup and first run"],
    ["/guides/playwright","Start your first session with Playwright","Welcome / Quick start / Playwright",[["credentials","1. Get your credentials"],["install","2. Install dependencies"],["run","3. Run a template"],["result","4. Inspect the completed session"],["expected-output","Expected output"],["cleanup","5. Cleanup"]]],
    ["/guides/puppeteer","Start your first session with Puppeteer","Welcome / Quick start / Puppeteer",[["credentials","1. Get your credentials"],["install","2. Install dependencies"],["run","3. Run the example"],["result","4. Inspect the completed session"],["expected-output","Expected output"],["cleanup","5. Cleanup"]]],
    ["/guides/interact","Submit a form and verify the result","Platform / Browsers / Examples / Submit a form and verify the result",[["wait-for-the-thing-you-need","1. Wait for the thing you need"],["retry-carefully","2. Retry carefully"]]],
    ["/guides/troubleshooting","Troubleshooting","Platform / Browsers / Troubleshooting",[["a-useful-report","1. A useful report"],["diagnose-compatibility","2. Diagnose compatibility"],["3-what-should-i-check-if-the-cdp-connection-fails","3. What should I check if the CDP connection fails?"]]],
    ["/billing","Usage & billing","More / Plans and billing / Usage & billing",[["1-view-usage-and-remaining-allowances","1. View usage and remaining allowances"],["2-payments-and-credits","2. Payments and credits"],["1-buy-a-plan-or-add-on","(1) Buy a plan or add-on"],["2-confirm-a-payment","(2) Confirm a payment"],["3-credits","(3) Credits"]]],
    ["/usage","Usage API and SDKs","More / Plans and billing / Usage API and SDKs",[["availability","1. Make your first request"],["current-usage","2. Current usage"],["historical-usage","3. Historical usage"],["sdk-examples","4. SDK examples"],["nodejs-sdk","(1) Node.js SDK"],["python-sdk","(2) Python SDK"],["errors-and-rate-limits","5. Errors and rate limits"]],"APIs & SDKs / Usage"],
    ["/agent/runs","View and manage Runs","Platform / Browser Agent / View and manage Runs",[["1-inspect-progress","1. Inspect progress"],["2-preview-and-replay","2. Preview and replay"],["3-pause-resume-and-cancel","3. Pause, resume, and cancel"],["4-understand-run-states","4. Understand Run states"]]],
    ["/webfetch","Web Fetch","Platform / Web Fetch / Overview",[["what-it-covers","1. What It Covers"],["authentication","2. Authentication"],["start-here","3. Start Here"],["typical-workflow","4. Typical Workflow"],["common-output-fields","5. Common Output Fields"],["integration-scope-and-usage","6. Integration Scope and Usage"]]],
    ["/webextract","Web Extract","Platform / Web Extract / Overview",[["try-an-example","1. Try an example"],["define-the-output","2. Define the output"],["integrate","3. Integrate Web Extract"],["page-source","4. Choose a page source"]]],
    ["/webextract/quickstart","Getting started with Web Extract","Platform / Web Extract / Getting started",[["playground","1. Try it in the Playground"],["authentication","2. Get credentials"],["send-your-first-request","3. Send the first request"],["read-the-result","4. Read the result"]]],
    ["/webextract/reference/extract","Web Extract API","Platform / Web Extract / Extract API",[["authentication","1. Endpoint and headers"],["request-fields","2. Request fields"],["article-list","3. Extract a list of articles"],["response","4. Read the response"],["snapshot-reuse","5. Reuse a DOM snapshot"]],"APIs & SDKs / Web Extract / Extract API"],
    ["/webextract/reference/common-errors","Common Web Extract errors","Platform / Web Extract / Common errors",[["check-response","1. Check the response"],["check-schema","2. Check the schema"],["check-source","3. Check the source page"]],"APIs & SDKs / Web Extract / Common errors"],
    ["/websearch","Web Search","Platform / Web Search / Overview",[["try-a-search","1. Try a search"],["pricing-and-monthly-allowance","2. Pricing and monthly allowance"],["integrate-the-api","3. Integrate the API"],["search-extract-or-interact","4. Search, extract, or interact"]]],
    ["/agent/instructions","Write task instructions","Platform / Browser Agent / Write instructions",[["1-separate-reusable-rules-from-per-run-input","1. Separate reusable rules from per-run input"],["2-structure-the-instruction","2. Structure the instruction"],["3-choose-an-output-format","3. Choose an output format"],["4-validate-an-instruction-change","4. Validate an instruction change"]]],
    ["/runtime/capabilities/fetch","fetch","Platform / Runtime / API Reference / fetch",[["fetch","1. fetch(input, init?)"],["network","(1) Network scope and request options"],["proxy","(2) Outbound proxy"],["response","2. Response"],["body","Body methods"],["abort","3. Cancellation and timeouts"],["http-service","4. Create an HTTP service"],["handler","(1) Handler and parameters"],["wait-until","(2) Background work"],["lifecycle","(3) Run and lifecycle"]],"APIs & SDKs / Runtime / fetch"],
    ["/runtime/capabilities/remote/fetch","host.fetch","Platform / Runtime / API Reference / lexmount:remote / host.fetch",[["hostfetchinput-options","1. host.fetch(input, options?)"]],"APIs & SDKs / Runtime / lexmount:remote / host.fetch"],
    ["/runtime/capabilities/remote/fs","host.fs","Platform / Runtime / API Reference / lexmount:remote / host.fs",[["read-file","1. host.fs.readFile(path)"],["read-text-file","2. host.fs.readTextFile(path)"],["read-dir","3. host.fs.readDir(path)"],["stat","4. host.fs.stat(path)"],["write-file","5. host.fs.writeFile(path, data, options?)"],["write-text-file","6. host.fs.writeTextFile(path, data, options?)"],["mkdir","7. host.fs.mkdir(path, options?)"],["remove","8. host.fs.remove(path, options?)"]],"APIs & SDKs / Runtime / lexmount:remote / host.fs"],
    ["/runtime/capabilities/remote/http","host.http","Platform / Runtime / API Reference / lexmount:remote / host.http",[["http-serve","1. host.http.serve(options)"],["http-server","2. HttpServer"]],"APIs & SDKs / Runtime / lexmount:remote / host.http"],
    ["/runtime/capabilities/remote/process","host.process","Platform / Runtime / API Reference / lexmount:remote / host.process",[["process-list","1. host.process.list()"],["process-get","2. host.process.get(pid)"],["process-info","3. ProcessInfo"],["exec","4. host.process.exec(command)"],["spawn","5. host.process.spawn(command)"],["kill","6. child.kill()"]],"APIs & SDKs / Runtime / lexmount:remote / host.process"],
    ["/runtime/capabilities/remote/tcp","host.tcp","Platform / Runtime / API Reference / lexmount:remote / host.tcp",[["tcp-connect","1. host.tcp.connect(options)"],["tcp-listen","2. host.tcp.listen(options?)"],["tcp-connection","3. TcpConnection"],["tcp-listener","4. TcpListener"]],"APIs & SDKs / Runtime / lexmount:remote / host.tcp"],
    ["/runtime/capabilities/browser","lexmount:browser","Platform / Runtime / API Reference / lexmount:browser",[["options","1. Shared options"],["management","2. Session management"],["create","(1) browser.create(options?)"],["get","(2) browser.get(sessionId, options?)"],["list","(3) browser.list(options?)"],["destroy","(4) browser.destroy(sessionId, options?)"],["session-info","(5) SessionInfo"],["session","3. BrowserSession"],["get-info","(1) session.getInfo(options?)"],["targets","(2) session.targets(options?)"],["keepalive","(3) session.keepalive(options?)"],["session-destroy","(4) session.destroy(options?)"],["actions","4. Page actions"],["open-url","(1) session.openUrl(url, options?)"],["eval","(2) session.eval(expression, options?)"],["wait-selector","(3) session.waitSelector(selector, options?)"],["wait-text","(4) session.waitText(text, options?)"],["click","(5) session.click(selector, options?)"],["fill","(6) session.fill(selector, value, options?)"],["screenshot","(7) session.screenshot(options?)"],["pdf","(8) session.pdf(options?)"],["snapshot","(9) session.snapshot(options?)"],["raw","(10) session.raw(method, params?, options?)"],["errors","5. Errors and cleanup"]],"APIs & SDKs / Runtime / lexmount:browser"],
    ["/runtime/capabilities/env","lexmount:env","Platform / Runtime / API Reference / lexmount:env",[["env","1. Default export env"],["read","(1) Read a variable"],["snapshot","(2) Configuration and snapshots"],["http-handler","(3) Read from an HTTP handler"]],"APIs & SDKs / Runtime / lexmount:env"],
    ["/runtime/capabilities/remote","lexmount:remote overview","Platform / Runtime / API Reference / lexmount:remote / lexmount:remote",[["hosts","1. Host discovery"],["get-remote-hosts","(1) getRemoteHosts()"],["remote-hosts","(2) remoteHosts"],["permissions","2. Client permissions"],["errors","3. Errors and resource release"]],"APIs & SDKs / Runtime / lexmount:remote"],
    ["/runtime/capabilities/storage","lexmount:storage overview","Platform / Runtime / API Reference / lexmount:storage / lexmount:storage",[["resources","1. Resources and associations"],["errors","2. StorageError"]],"APIs & SDKs / Runtime / lexmount:storage"]
  ];
  const selector = '[role="dialog"][data-search-item="dialog"]';
  const words = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  function mount(dialog, previous, from, submitted) {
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
      const inApi = /^\/api(?:\/|$)/.test(location.pathname);
      // Only an empty field should show the entire index.
      const candidates = !query && input.value.trim() ? [] : entries;
      for (const [path, title, docsTrail, headings, apiTrail] of candidates) {
        const useAlias = inApi && apiTrail;
        const trail = useAlias ? apiTrail : docsTrail;
        const key = words(title + ' ' + path + ' ' + trail);
        const section = query && headings.find(([id, text]) => terms.every(t => words(text).includes(t)));
        const page = terms.every(t => key.includes(t));
        if (!page && !section) continue;
        const rank = words(trail.split(' / ').at(-1)) === query ? 0 :
          words(title).includes(query) ? 1 : page ? 2 : 3;
        const href = (useAlias ? '/api' : '') + path;
        matches.push({rank, title, href: page ? href : href + '#' + section[0],
          detail: page ? trail : section[1]});
      }
      matches.sort((a,b) => a.rank - b.rank);
      status.textContent = matches.length ?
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
      if (/mint login.+activate search/i.test(dialog.textContent)) {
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
