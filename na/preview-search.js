// Preview only. The local CLI disables native search until an editor signs in.
// Leave the hosted product and signed-in CLI completely under Mintlify's control.
(() => {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
  // Path, title, Docs breadcrumb, headings and optional API breadcrumb.
  const entries = [
    ["/home","Home","Welcome / Home",[["section-6","Get started"],["section-10","Products and services"],["section-16","Use cases"]]],
    ["/overview","Overview","Welcome / Overview",[["section-26","Sign up or sign in"],["section-31","Explore the Dashboard"],["section-36","Organizations and projects"],["section-44","Run your first session in the Playground"],["section-46","Open the Browser Playground"],["section-48","Run the sample"],["section-53","Check the results"],["section-58","Inspect session details"],["section-65","Manage browser sessions"],["section-69","Start building"]]],
    ["/features","All features","Welcome / All features",[["section-79","Read pages and extract data"],["section-81","Automate a browser"],["section-83","Access sites and sign in"],["section-85","Interact with pages and save results"],["section-87","Troubleshoot and scale"]]],
    ["/why-lexmount","Why WebHops?","Welcome / Why WebHops?",[["section-92","Run browsers without maintaining infrastructure"],["section-96","Choose a browser engine"],["section-101","Keep your automation framework"],["section-106","Reuse login state across sessions"],["section-109","Monitor and troubleshoot tasks"],["section-114","Run tasks in parallel"]]],
    ["/identity","Identity and access","Welcome / Identity and access",[["section-123","Access a website"],["section-125","Browser proxies"],["section-129","Automatic CAPTCHA handling"],["section-133","Manage site credentials"],["section-135","Sign in manually"],["section-138","Credential connections"],["section-143","Complete identity verification yourself"],["section-146","Human assistance"],["section-148","Take over the browser"],["section-153","Reuse login state across sessions"],["section-155","Save login state"],["section-157","Reuse a profile in a browser session"],["section-161","Reuse a profile in Browser Agent"],["section-165","Choose an access method"],["section-168","Protect identities and credentials"]]],
    ["/cli-mcp","CLI, Skills, and MCP","Welcome / Quickstarts / CLI, Skills, and MCP",[["section-175","Install the CLI and Skill in your agent"],["section-177","Cloud Browser installation prompt"],["section-180","Web Fetch installation prompt"],["section-184","Authorize access"],["section-203","Run your first task and view the results"],["section-213","Connect MCP to ChatGPT"],["section-214","Add MCP service"],["section-220","Authorize access"],["section-230","Run your first task and view the results"],["videos","Walkthroughs"]]],
    ["/agent/quickstart","Browser Agent","Welcome / Quickstarts / Browser Agent",[["section-243","Create an Agent"],["section-250","Define the output"],["section-255","Run the task"],["section-258","View the results"]]],
    ["/guides/playwright","Playwright","Welcome / Quickstarts / Playwright",[["section-271","Get your API key and project ID"],["templates","Download a runnable template"],["section-279","Install Playwright and the lexmount SDK"],["section-286","Modify existing code or run the example project"],["section-293","Python"],["section-297","Node.js"],["section-301","Inspect session details"],["section-307","Expected output"],["section-313","Close the session"]]],
    ["/guides/puppeteer","Puppeteer","Welcome / Quickstarts / Puppeteer",[["section-322","Get your API key and project ID"],["templates","Download a runnable template"],["section-330","Install Puppeteer and the lexmount SDK"],["section-334","Modify existing code or run the example"],["section-340","Run the full example"],["section-343","Inspect session details"],["section-349","Expected output"],["section-354","Close the session"]]],
    ["/guides/getting-started","Create a browser session","Platform / Browser / Getting started / Create a browser session",[["section-363","What is a browser session?"],["section-365","Create a browser session"],["section-366","Prerequisites"],["section-371","Create via code"],["section-382","Create via dashboard"],["section-386","What do you receive after creation"],["section-389","Optional configuration during session creation"],["section-391","Select browser engine"],["section-395","Basic Configuration"],["section-398","Advanced Configuration"],["section-403","What can you do after creating a browser session"],["section-406","When to use cloud browsers"]]],
    ["/guides/browser-modes","Moli vs. Chromium","Platform / Browser / Getting started / Moli vs. Chromium",[["section-412","What is Moli?"],["section-416","How Moli and Chromium work"],["section-423","Feature and compatibility comparison"],["section-425","Performance and resource consumption comparison"],["section-431","How to choose the right browser engine"],["section-432","When to select Moli"],["section-435","When to select Chromium"],["section-439","How to specify the browser engine"],["section-440","Via the console"],["section-442","Via SDK"],["section-450","Frequently asked questions"],["section-451","Can Moli execute JavaScript?"],["section-453","Can Moli take screenshots of web pages?"],["section-455","Can Moli fully replace Chromium?"],["section-457","Is Moli always faster in task execution?"]]],
    ["/guides/connect","Connect to and use a browser session","Platform / Browser / Getting started / Connect to and use a browser session",[["section-460","Connect to and control the browser in code"],["section-462","Retrieve the connection URL"],["section-466","Use Playwright"],["section-472","Using Puppeteer"],["section-475","Connection precautions"],["section-485","Manual operations and takeover"],["section-488","View browser in real time"],["section-495","End browser session"]]],
    ["/guides/headless","What is a headless browser?","Platform / Browser / Getting started / What is a headless browser?",[["section-503","How headless browsers work"],["section-506","Why use headless browsers"],["section-511","How to use a headless browser"],["section-512","Run Moli locally"],["section-526","Run browser in the cloud"]]],
    ["/guides/managed","Managed vs. self-hosted browsers","Platform / Browser / Getting started / Managed vs. self-hosted browsers",[["section-531","What do you need to manage when self-hosting a browser"],["section-535","What capabilities does WebHops Cloud Browser offer?"],["section-539","How to compare performance between the two methods"],["section-543","How to choose a deployment method"]]],
    ["/guides/configuration","Configuration overview","Platform / Browser / Browser configuration / Configuration overview",[["section-549","Available configuration options"],["section-551","Configuration support by browser engine"],["section-557","Combine configuration options"],["section-1607","Locate the resources used by the task"]]],
    ["/guides/contexts","Profiles","Platform / Browser / Browser configuration / Profiles",[["section-570","Save login state in the Dashboard"],["section-574","Reuse login state in a new session"],["section-577","Choose read-write mode"],["section-581","Verify login state via SDK"],["section-592","Manage profiles"]]],
    ["/guides/credentials-and-profiles","Credential connections","Platform / Browser / Browser configuration / Credential connections",[["section-597","Prepare login information in 1Password"],["section-599","Add a connection in the dashboard"],["section-606","Manage connections"],["section-608","Frequently asked questions"]]],
    ["/guides/window-size","Browser window size","Platform / Browser / Browser configuration / Browser window size",[["section-617","Set window width and height"],["section-620","Compare the layout of the same web page under two different dimensions"],["section-629","Why does the screenshot size differ from the set value?"]]],
    ["/guides/extensions","Browser extensions","Platform / Browser / Browser configuration / Browser extensions",[["section-636","Prepare the extension package"],["section-644","Upload and load the extension"],["section-652","Load and verify the extension via SDK"],["section-659","Manage extensions"]]],
    ["/guides/proxy","Browser proxies","Platform / Browser / Browser configuration / Browser proxies",[["section-663","Select proxy source"],["section-666","Use official proxies or external proxies"],["section-668","Official proxies"],["section-674","External proxies"],["section-676","View actual exit IP"],["section-682","Access internal websites via local proxy"],["section-691","How to confirm the proxy is active"],["section-693","Frequently asked questions"]]],
    ["/guides/captcha","Automatic CAPTCHA handling","Platform / Browser / Browser configuration / Automatic CAPTCHA handling",[["section-696","What is automatic CAPTCHA handling"],["section-701","Enable automatic CAPTCHA handling"],["section-702","Enable via the Dashboard"],["section-706","Enable via SDK"],["section-713","CAPTCHA handling mechanism"],["section-717","Usage quotas and billing rules"],["section-722","Frequently asked questions"]]],
    ["/guides/regions","Browser regions","Platform / Browser / Browser configuration / Browser regions",[["section-731","Query available regions"],["section-736","Specify the runtime region"],["section-742","Verify the selected region"],["session-region","Check where a session runs"]]],
    ["/guides/camera","Local camera access","Platform / Browser / Browser configuration / Local camera access",[["section-760","Try out camera sharing in the Playground"],["section-763","Use it in your own session"],["section-765","Stop sharing"],["section-768","Troubleshoot issues based on preview status"]]],
    ["/guides/session-management","Session management","Platform / Browser / Session management / Session management",[["section-1590","How to find the session created by code?"]]],
    ["/guides/session-lifecycle","Session lifecycle and status","Platform / Browser / Session management / Session lifecycle and status",[["section-774","How does a browser session end?"],["section-778","Session status"],["section-781","View via Dashboard"],["section-786","View via SDK"],["section-793","View browser usage"],["verify-cleanup","Verify that resources were released"]]],
    ["/guides/timeouts","Session timeouts","Platform / Browser / Session management / Session timeouts",[["section-799","Session activation timeout"],["section-809","Troubleshoot according to the error steps"]]],
    ["/guides/stop-session","Stop a session","Platform / Browser / Session management / Stop a session",[["section-813","Stop a session in the Dashboard"],["section-816","Stop a session with the SDK"]]],
    ["/guides/long-sessions","Long-running tasks","Platform / Browser / Session management / Long-running tasks",[["section-828","Do you need to keep the browser open?"],["section-831","Select a page that represents completion of the task"],["section-833","Use Playwright to wait for the specified result"]]],
    ["/guides/resume","Resume interrupted tasks","Platform / Browser / Session management / Resume interrupted tasks",[["section-844","Check the original session"],["section-851","Proceed with the task by number"],["section-854","Continue in a new session"]]],
    ["/guides/concurrency","Batch processing and concurrency","Platform / Browser / Session management / Batch processing and concurrency",[["section-859","Estimate the number of tasks that can run concurrently"],["section-861","Limit concurrency within the program"],["section-865","What if you reach the concurrency limit?"],["section-867","Monitor session status in Runtime"]]],
    ["/guides/browser-actions","Browser actions","Platform / Browser / Browser actions / Browser actions",[]],
    ["/guides/interact","Interact with a page","Platform / Browser / Browser actions / Interact with a page",[["section-874","Fill out forms and check the page's response"],["section-877","Determine whether a real submission was successful"]]],
    ["/guides/tabs","Work with multiple tabs","Platform / Browser / Browser actions / Work with multiple tabs",[["section-881","Handle a page that opens after a click"],["section-888","Find the already opened page"]]],
    ["/guides/dialogs","Handle pop-ups and dialogs","Platform / Browser / Browser actions / Handle pop-ups and dialogs",[["section-892","Determine the popup type"],["section-895","Preview and confirm saving draft"],["section-903","Clicking produces no expected result"]]],
    ["/guides/extract-content","Extract page content","Platform / Browser / Browser actions / Extract page content",[["section-907","Extract title, body, and link"],["section-910","Read HTML or structured records"]]],
    ["/guides/timezone","Browser time zone","Platform / Browser / Browser actions / Browser time zone",[["section-916","Read the current page's time zone"],["section-919","Compare the display results of the same moment in different time zones"],["section-927","Verify the displayed results"]]],
    ["/guides/files","Files and screenshots","Platform / Browser / Files and screenshots / Files and screenshots",[["section-935","Are files stored locally or in the cloud?"]]],
    ["/guides/downloads","Download files","Platform / Browser / Files and screenshots / Download files",[["section-938","Prepare the download environment"],["section-940","Download and retrieve a single file"],["section-949","Retrieve multiple files in a single operation"],["section-957","File not found in download list"]]],
    ["/guides/screenshots","Take screenshots","Platform / Browser / Files and screenshots / Take screenshots",[["section-961","Capture current screen and full web page"],["section-970","When to take screenshots"]]],
    ["/guides/pdf","Generate PDFs","Platform / Browser / Files and screenshots / Generate PDFs",[["section-974","Export the current page in the terminal"],["section-978","Save PDF in Runtime"]]],
    ["/guides/observability","Monitor and troubleshoot sessions","Platform / Browser / Observability / Monitor and troubleshoot sessions",[]],
    ["/guides/live","Live View","Platform / Browser / Observability / Live View",[["section-997","View a running session"],["section-1001","View multiple sessions simultaneously"],["section-1005","What to do when a website requests re-login"],["section-1010","No real-time video feed is visible"],["past-sessions","Inspect a completed session"]]],
    ["/guides/replay","Session replay","Platform / Browser / Observability / Session replay",[["section-1014","Enable recording when creating a session"],["section-1017","Turn on in the Dashboard"],["section-1019","Enable via SDK"],["section-1026","Play back a previously ended session"],["section-1030","Navigate to the specific page"],["section-1033","When recording is unavailable"]]],
    ["/guides/network","Inspect network requests and events","Platform / Browser / Observability / Inspect network requests and events",[["section-1038","Identify the time and page where the error occurred"],["section-1042","Investigate anomalies based on request status"],["section-1047","Categorize three types of troubleshooting information"],["section-1049","Use Playwright to capture error signals"],["section-1057","Report a reproducible issue"]]],
    ["/guides/recording","Save session recordings","Platform / Browser / Observability / Save session recordings",[["section-1061","Prepare the session ID"],["section-1068","Query replay status and tabs"],["section-1075","Save MP4 file"],["section-1083","No URL or save failure"]]],
    ["/guides/security","Security and access control","Platform / Browser / Security and access control / Security and access control",[]],
    ["/guides/local-proxy","Access restricted sites and private networks","Platform / Browser / Security and access control / Access restricted sites and private networks",[["section-1108","The website allows access only from specific IP addresses"],["section-1112","The website can only be accessed via the internal network or VPN"],["section-1115","Troubleshoot based on error messages"],["5-requirements","Requirements"],["6-nodejs-example","Node.js Example"],["7-python-example","Python Example"],["8-tunnel-options-and-lifecycle","Tunnel Options and Lifecycle"],["9-scope-and-billing","Scope and Billing"],["10-troubleshooting","Troubleshooting"],["11-maintained-demos","Maintained Demos"]]],
    ["/guides/privacy","Browser data and privacy","Platform / Browser / Security and access control / Browser data and privacy",[["section-1119","Use separate accounts"],["section-1122","Decide which data needs to be saved"],["section-1125","Before reporting an issue to a colleague,"]]],
    ["/guides/browser-cli","Browser CLI","Platform / Browser / Browser CLI",[["section-1524","Installation and authorization"],["section-1529","Create and verify a session"],["section-1535","Interact with web pages"],["section-1536","Open a web page and verify the result"],["section-1539","Select the tab to operate"],["section-1544","Close the session"],["script-cleanup","Close the session when the script exits"],["section-1548","Common commands and parameters"],["section-1553","Frequently asked questions"]]],
    ["/webfetch","Web Fetch overview","Platform / Web Fetch / Web Fetch overview",[["section-1133","Read the body, extract specific fields, or operate on a web page?"],["section-1135","How are requests counted?"],["typical-workflow","Typical Workflow"],["common-output-fields","Common Output Fields"],["integration-scope-and-usage","Integration Scope and Usage"]]],
    ["/webfetch/quickstart","Fetch your first page","Platform / Web Fetch / Fetch your first page",[["section-1140","Prerequisites"],["section-1142","Run it in the Playground"],["section-1147","Run the command in the terminal"],["section-1152","Verify the extraction result"],["when-to-use-dump-dom","When To Use Dump DOM"],["optional-debug-fields","Optional Debug Fields"],["next","Related references"],["integration-checklist","Integration Checklist"]]],
    ["/webfetch/results","Read a Web Fetch response","Platform / Web Fetch / Read a Web Fetch response",[["section-1159","Save the title, body, and source"],["section-1162","Is the content ready to use?"]]],
    ["/webfetch/snapshots","Capture and reuse page snapshots (Dump DOM)","Platform / Web Fetch / Capture and reuse page snapshots (Dump DOM)",[["section-1167","Take a web page snapshot"],["section-1172","Extract the body content from the same snapshot"],["section-1176","What if the body text isn't present in the snapshot?"]]],
    ["/webfetch/troubleshooting","Troubleshoot Web Fetch","Platform / Web Fetch / Troubleshoot Web Fetch",[["section-1184","The request succeeded, but no body content was retrieved"],["section-1187","View the extraction process"],["section-1191","Where should you check first when a request fails?"],["section-1193","What should be provided when reporting an issue?"]]],
    ["/webfetch/cli","Web Fetch CLI","Platform / Web Fetch / Web Fetch CLI",[["section-1562","Installation and authorization"],["section-1566","Extract the web page body"],["section-1569","Save and reuse the web page snapshot"],["section-1574","Common parameters"],["section-1576","Frequently asked questions"]]],
    ["/webextract","Web Extract overview","Platform / Web Extract / Web Extract overview",[["define-the-output","Define the output"],["integrate","Integrate Web Extract"],["page-source","Choose a page source"]]],
    ["/webextract/quickstart","Extract your first page title","Platform / Web Extract / Extract your first page title",[["section-1203","Extract a page heading"],["section-1206","Understand the fields and extraction instructions"],["section-1210","Use the results in your application"],["authentication","Get credentials"],["send-your-first-request","Send the first request"],["read-the-result","Read the result"]]],
    ["/webextract/lists","Extract a list of articles","Platform / Web Extract / Extract a list of articles",[]],
    ["/webextract/snapshots","Extract data from a snapshot","Platform / Web Extract / Extract data from a snapshot",[]],
    ["/webextract/troubleshooting","Troubleshoot Web Extract","Platform / Web Extract / Troubleshoot Web Extract",[]],
    ["/websearch","Web Search","Platform / Web Search / Overview",[["try-a-search","Try a search"],["pricing-and-monthly-allowance","Pricing and monthly allowance"],["integrate-the-api","Integrate the API"],["search-extract-or-interact","Search, extract, or interact"]]],
    ["/websearch/quickstart","Quick Start","Platform / Web Search / Getting started",[["playground","Try a search in the Playground"],["get-credentials","Get credentials"],["search-the-web","Search the web"],["set-language-region-and-domains","Set language, region, and domains"],["set-a-time-budget","Set a time budget"]]],
    ["/websearch/reference/search","Search API","Platform / Web Search / Search API",[["request-body","Request body"],["request-fields","Request fields"],["domain-filters","Domain filters"],["complete-curl-example","Complete cURL example"],["time-budget-and-result-count","Time budget and result count"],["response","Response"],["complete-response-example","(1) Complete response example"],["top-level-fields","(2) Top-level fields"],["http-and-search-status","(3) HTTP and search status"],["web-results","(4) Web results"],["request-errors","Request errors"]]],
    ["/agent","Browser Agent overview","Platform / Browser Agent / Browser Agent overview",[["section-1283","When should you use the Browser Agent?"],["section-1286","What's the difference between an agent and a run?"]]],
    ["/agent/first-task","Run your first task","Platform / Browser Agent / Run your first task",[["section-1291","Create an agent"],["section-1296","Enable structured output"],["section-1301","Initiate a run"],["section-1304","View the results"]]],
    ["/agent/instructions","Write instructions and define outputs","Platform / Browser Agent / Write instructions and define outputs",[["section-1311","What content must be filled each time?"],["section-1313","Clearly outline task boundaries"],["section-1317","Choose text or JSON"],["4-validate-an-instruction-change","Validate an instruction change"]]],
    ["/agent/examples","Task examples","Platform / Browser Agent / Task examples",[["1-structured-page-reading","Structured page reading"],["2-one-off-summary","One-off summary"],["3-ask-for-a-summary-language","Ask for a summary language"]]],
    ["/agent/runs","View and manage runs","Platform / Browser Agent / View and manage runs",[["section-1322","Confirm which step the agent reached"],["section-1324","Decide on the next step based on the run status"],["section-1327","Track runs within the app"],["section-1330","What should be recorded when a run fails?"],["3-pause-resume-and-cancel","Pause, resume, and cancel"]]],
    ["/agent/assistance","Human assistance and takeover","Platform / Browser Agent / Human assistance and takeover",[["section-1334","Handle human assistance requests in the Dashboard"],["section-1344","Return control to the application"]]],
    ["/guides/browser-agent-takeover","Take over a run with the SDK","Platform / Browser Agent / Take over a run with the SDK",[["enable-human-assistance","Enable help requests"],["assist","Read the request and do the work"],["confirm-outcome","Confirm the outcome and continue the same Run"],["reuse-a-signed-in-context","Reuse authenticated browser state"],["pause-run","Pause a Run and take control"],["nodejs","Node.js v2 takeover example"]]],
    ["/agent/profiles","Reuse a signed-in profile","Platform / Browser Agent / Reuse a signed-in profile",[["section-1351","Save and verify login"]]],
    ["/agent/images","Use reference images","Platform / Browser Agent / Use reference images",[["section-1357","Prepare images and tasks"],["section-1360","Verify the results"]]],
    ["/agent/integration","Read structured results in your app","Platform / Browser Agent / Read structured results in your app",[]],
    ["/agent/troubleshooting","Troubleshoot failed runs","Platform / Browser Agent / Troubleshoot failed runs",[["section-1367","Locate issues by run number"],["section-1369","Reproduce and report the issue"]]],
    ["/runtime","Runtime overview","Platform / Runtime / Runtime overview",[["section-1376","When to use Runtime?"],["section-1378","Where to start?"],["instances-and-executions","Instances and executions"]]],
    ["/runtime/quickstart","Run your first script","Platform / Runtime / Run your first script",[["section-1382","Create an instance"],["section-1384","Run the code"],["section-1389","Check the output"],["manage","Stop, delete, and find instances"],["4-where-to-go-next","Where to go next"],["use-your-computer-or-server","Use your computer or server"],["databases","Databases"],["storage-resources","Storage"]]],
    ["/runtime/instances","Manage instances and execution history","Platform / Runtime / Manage instances and execution history",[["section-1396","Why does the instance show \"Completed\" even if the task succeeded?"],["section-1399","Re-run the previous code"],["section-1401","What's the difference between stopping and deleting?"]]],
    ["/runtime/browser","Control a cloud browser","Platform / Runtime / Control a cloud browser",[["section-1407","Create a browser and verify the page title"],["section-1411","Verify the screenshot result"],["section-1414","Use an existing session"]]],
    ["/runtime/storage","Persist data across runs","Platform / Runtime / Persist data across runs",[["section-1418","Select storage type"],["section-1420","Create and associate KV storage"],["section-1422","Run the process twice consecutively"],["section-1426","What if the storage cannot be found?"]]],
    ["/runtime/cli","Deploy a project with the CLI","Platform / Runtime / Deploy a project with the CLI",[["section-1430","Install and configure the connection"],["section-1434","Deploy a local task"],["section-1442","Choose deploy, start, or stop"],["section-1445","If the project runs locally but the module is missing after deployment?"],["section-1447","When is a remote client required?"]]],
    ["/runtime/commands","Runtime CLI command reference","Platform / Runtime / Runtime CLI command reference",[["install","Download and install"],["configure","Configure the connection"],["deploy","Deploy your first project"],["project-config","Project configuration and files"],["instances","Manage instances by ID"],["storage","Manage storage and associations"],["daemon","Connect your computer or server"],["autostart","Configure automatic startup"],["use-client","Use your own computer or server"],["update","Version and updates"],["help","Help and troubleshooting"]]],
    ["/runtime/http","Publish an HTTP service","Platform / Runtime / Publish an HTTP service",[["section-1452","Create a health check endpoint"],["section-1455","Verify access results"],["section-1458","Debug and stop service"]]],
    ["/runtime/modules","Runtime capabilities","Platform / Runtime / Runtime capabilities",[["section-1462","Select the runtime module"],["section-1465","Send network requests"],["section-1467","Read text and verify status"],["section-1470","When a request fails"],["section-1472","Read environment variables"],["section-1477","Use cloud browser"],["section-1480","Choose persistent storage"],["section-1482","Save small amounts of state (KV Storage)"],["section-1486","Save file (Object Storage)"],["section-1490","Query by record (IndexedDB)"],["section-1494","Connect to a remote client"],["section-1496","Select the online client"],["section-1499","Troubleshoot connection issues"],["section-1501","Initiate a request from the client (Remote Fetch)"],["section-1505","Access client files"],["section-1509","Query client processes"],["section-1513","Check TCP connection"],["section-1517","The client receives an HTTP request"]]],
    ["/runtime/examples","Runtime examples","Platform / Runtime / Runtime examples",[["public-http","Publish a public HTTP service"],["projects","Multiple files and images"],["storage","Keep data across runs"],["indexeddb","Persist structured records with IndexedDB"],["object-storage","Store and serve a file"],["kv-storage","Save JSON with a TTL in KV storage"],["browser","Cloud browser navigation, screenshots, and snapshots"],["hosts","Discover clients"],["debug","Debug a client in Dashboard"],["read-files-and-directories","Read files and directories"],["write-a-file","Write a file"],["request-a-service-on-the-clients-local-or-private-network","Request a service on the client's local or private network"],["inspect-and-execute-processes","Inspect and execute processes"],["streaming-processes-and-stdin","Streaming processes and stdin"],["connect-and-listen-over-tcp","Connect and listen over TCP"],["listen-for-http-on-the-client","Listen for HTTP on the client"],["inspect","Debug an instance"]]],
    ["/organization","Manage organizations and projects","Administration and support / Organizations and projects / Manage organizations and projects",[["section-1594","Select a project and copy its Project ID"],["section-1587","Where are the three IDs used?"],["section-1599","When do you need to create a new organization?"],["2-isolation-and-sharing-at-each-level","Isolation and sharing at each level"],["4-where-to-find-controls-in-the-dashboard","Where to find controls in the Dashboard"],["1-dashboard-locations","Dashboard locations"],["2-what-happens-when-you-switch-organizations","What happens when you switch organizations"],["transfer","Transfer ownership, leave, or delete an organization"],["1-transfer-ownership","Transfer ownership"],["2-leave-an-organization","Leave an organization"],["3-delete-an-organization","Delete an organization"]]],
    ["/dashboard/members","Members and permissions","Administration and support / Organizations and projects / Members and permissions",[["section-1612","Add team members"],["1-roles-and-how-access-is-granted","Roles and how access is granted"],["3-edit-permissions-or-remove-members","Edit permissions or remove members"],["3-when-do-changes-to-roles-or-permissions-take-effect","When do changes to roles or permissions take effect?"],["section-1617","Why can't colleagues see the entry point?"],["section-1619","View permission change records"],["section-1621","Hand over organizational management permissions"],["matrix","Role permissions matrix"]]],
    ["/dashboard/keys","API key management","Administration and support / Organizations and projects / API key management",[["4-compare-the-two-key-types","Compare the two key types"],["section-1625","Apply for a personal debugging key"],["section-1628","Create a project key"],["2-sync-status-and-key-read-auditing","Sync status and key-read auditing"],["project-id","Project ID"],["credentials","Credentials and service address"],["section-1631","Rotate a production API key"],["5-membership-changes-and-security-practices","Membership changes and security practices"],["1-how-membership-changes-affect-keys","How membership changes affect keys"],["2-security-practices","Security practices"]]],
    ["/account","Account and security","Administration and support / Personal account / Account and security",[["section-1649","View User ID and profile information"],["section-1654","Change or reset your password"],["3-delete-your-account","Delete your account"]]],
    ["/dashboard/notifications","Notifications","Administration and support / Personal account / Notifications",[["account-notifications","Check account notifications"],["payment-notifications","Verify a payment"]]],
    ["/plans","Plans and features","Administration and support / Plans and billing / Plans and features",[["1-pick-a-plan","Monthly prices"],["section-1660","Compare plans"],["section-1663","Check feature availability"],["section-1666","Estimate batch usage"],["4-custom-plans","Custom plans"]]],
    ["/usage","Usage and quotas","Administration and support / Plans and billing / Usage and quotas",[["section-1638","View remaining quota and reset time"],["search-usage","Web Search allowance"],["section-1646","Which allowance applies?"]]],
    ["/dashboard/packs","Purchases and renewals","Administration and support / Plans and billing / Purchases and renewals",[["buy","Renew, upgrade or add requests"],["web-fetch-request-packs","Web Fetch pack prices"],["official-proxy-traffic","Official proxy traffic"],["section-1643","Verify the purchase result"]]],
    ["/capability-faq","Frequently asked questions","Administration and support / Help and support / Frequently asked questions",[]],
    ["/dashboard/troubleshooting","Troubleshooting","Administration and support / Help and support / Troubleshooting",[["section-1680","Investigate based on observed behavior"],["section-1682","Connect to the cloud browser from the corporate network"],["diagnose-compatibility","Diagnose compatibility"],["3-what-should-i-check-if-the-cdp-connection-fails","What should I check if the CDP connection fails?"]]],
    ["/contact","Contact us","Administration and support / Help and support / Contact us",[["section-1689","How to submit a problem report"],["partnership","Integrations and partnerships"]]],
    ["/examples","Examples by task","Examples / Examples by task",[]],
    ["/examples/browser","Collect data and interact with pages","Examples / Collect data and interact with pages",[["section-1700","Organize public web pages into JSON format"],["section-1704","After logging in, verify the specified account"],["section-1708","Fill out the form and verify the saved result"],["section-1712","Batch-check web page titles"],["section-1716","Save screenshots and check reports"]]],
    ["/examples/search-agent","Agent tasks","Examples / Agent tasks",[["section-1725","Let the Browser Agent verify the public service status"],["section-1729","Where to check first if results are unexpected"]]],
    ["/api/reference","API overview and authentication","API & SDK / API reference / Getting started / API overview and authentication",[["section-1738","Select API endpoint"],["section-1741","Configure request headers"],["section-1746","Browser sessions and Runtime"],["products","Browse by product"]]],
    ["/api/sessions","Session lifecycle","API & SDK / API reference / Cloud Browser / Session lifecycle",[["2-contexts-and-downloads","Contexts and downloads"],["3-browser-guides","Browser guides"]]],
    ["/api/contexts","Persistent contexts","API & SDK / API reference / Cloud Browser / Persistent contexts",[["1-manage-contexts","Manage contexts"],["2-sdk-references-and-profile-guide","SDK references and profile guide"]]],
    ["/api/downloads","Downloads","API & SDK / API reference / Cloud Browser / Downloads",[["1-retrieve-stored-files","Retrieve stored files"],["2-sdk-references-and-download-example","SDK references and download example"]]],
    ["/api/extensions","Extensions","API & SDK / API reference / Cloud Browser / Extensions",[["1-upload-and-attach-extensions","Upload and attach extensions"],["2-sdk-references-and-extension-guide","SDK references and extension guide"]]],
    ["/api/webfetch/read","Fetch page content","API & SDK / API reference / Web Fetch and Web Extract / Fetch page content",[["section-1766","Request parameters"],["section-1768","Request example"],["section-1770","Response"],["extraction-options","Extraction Options"],["response-shape","Response Shape"],["reuse-an-existing-dom_id","Reuse an Existing dom_id"],["enable-trace","Enable Trace"],["return-raw-dom","Return Raw DOM"],["debug-mode","Debug Mode"],["field-types-and-optional-output","Field Types and Optional Output"],["json-output","Web Extract custom JSON output"]]],
    ["/api/webfetch/snapshot","Capture a page snapshot (Dump DOM)","API & SDK / API reference / Web Fetch and Web Extract / Capture a page snapshot (Dump DOM)",[["section-1776","Request parameters"],["section-1778","Request example"],["section-1780","Response and reuse"],["engine-behavior","Engine Behavior"],["basic-example","Select an engine and inspect the output with jq"],["response-fields","Response Fields"],["filter-script--style","Filter script / style"],["reuse-dom_id","Reuse dom_id"],["snapshot-reuse-and-response-checks","Snapshot Reuse and Response Checks"]]],
    ["/api/webextract/extract","Extract structured data (Web Extract)","API & SDK / API reference / Web Fetch and Web Extract / Extract structured data (Web Extract)",[["section-1787","Request headers and parameters"],["section-1790","Request example"],["section-1793","Read the result"],["article-list","Extract a list of articles"],["response","Read the response"],["snapshot-reuse","Reuse a DOM snapshot"]]],
    ["/api/webfetch/reference/common-errors","Web Fetch errors","API & SDK / API reference / Web Fetch and Web Extract / Web Fetch errors",[["authentication","Authentication"],["http-status-guide","HTTP Status Guide"],["error-response-shapes","Error Response Shapes"],["frequent-cases","Frequent Cases"],["credentials-and-project-id","Credentials and Project ID"],["quota-or-regional-restriction","Quota or regional restriction"],["invalid-input","Invalid input"],["template-or-content-failures","Template or content failures"],["fetch-failures-and-timeouts","Fetch failures and timeouts"],["snapshot-failures","Snapshot failures"],["recommended-debug-flow","Recommended Debug Flow"]]],
    ["/api/webextract/reference/common-errors","Web Extract errors","API & SDK / API reference / Web Fetch and Web Extract / Web Extract errors",[["check-response","Check the response"],["check-schema","Check the schema"],["check-source","Check the source page"]]],
    ["/api/websearch/reference/search","Search API","API & SDK / API reference / Web Search / Web Search",[["request-body","Request body"],["request-fields","Request fields"],["domain-filters","Domain filters"],["complete-curl-example","Complete cURL example"],["time-budget-and-result-count","Time budget and result count"],["response","Response"],["complete-response-example","(1) Complete response example"],["top-level-fields","(2) Top-level fields"],["http-and-search-status","(3) HTTP and search status"],["web-results","(4) Web results"],["request-errors","Request errors"]]],
    ["/api/agent/manage","Manage agents","API & SDK / API reference / Browser Agent / Manage agents",[["section-1800","List of APIs"],["section-1802","Create parameters"],["section-1804","Create example"],["section-1808","Update example"]]],
    ["/api/agent/integration","Run tasks with an SDK or HTTP","API & SDK / API reference / Browser Agent / Run tasks with an SDK or HTTP",[["1-configure-credentials","Configure project credentials"],["2-create-and-run-page-reader","Create an Agent and run the task"],["python","Python"],["nodejs","Node.js"],["3-reuse-the-agent","Read the result and reuse the Agent"],["one-off-http-request","Create an ad-hoc task with HTTP"],["read-v2","Read a v2 Run from Node.js"]]],
    ["/api/agent/reference","Objects and methods","API & SDK / API reference / Browser Agent / Objects and methods",[["versions","Versions and capabilities"],["client","SDK client configuration"],["methods","Routes and methods"],["agent-input","Agent creation parameters"],["agent-response","Agent response"],["run-parameters","v2 Run creation parameters"],["receipt","Run creation receipt"],["read-the-response","GET v2 Run response"],["action","Action object"],["pause","Pause object"],["intervention","Intervention object"],["usage","Usage object"],["run-error","RunError object"],["update","Update, pagination and assistance completion"],["v1","v1 Run parameters and version differences"],["options","SDK request options"],["states","States"],["responses","Responses and errors"],["task-errors","Handle task errors"],["errors-and-retries","Reliable requests"],["support","Usage and support"],["capabilities","Capability notes"]]],
    ["/api/agent/run","Create and query runs","API & SDK / API reference / Browser Agent / Create and query runs",[["section-1813","Create parameters"],["section-1815","Submit a one-time task"],["section-1821","Query the run result"]]],
    ["/api/agent/assist","Pause, resume, and request assistance","API & SDK / API reference / Browser Agent / Pause, resume, and request assistance",[["section-1828","Control interface"],["section-1831","Submit assistance result"]]],
    ["/api/agent/images","Submit reference images","API & SDK / API reference / Browser Agent / Submit reference images",[["section-1838","Form fields"],["section-1840","Request example"]]],
    ["/api/agent/migration","Migrate from v1 to v2","API & SDK / API reference / Browser Agent / Migrate from v1 to v2",[["section-1845","Adjust the run interface"],["section-1847","Validate the migration"]]],
    ["/api/usage","Query current and historical usage","API & SDK / API reference / Project usage / Query current and historical usage",[["availability","Make your first request"],["section-1852","Current usage"],["section-1858","Historical usage"],["sdk-examples","SDK examples"],["nodejs-sdk","Node.js SDK"],["python-sdk","Python SDK"],["section-1862","Errors and rate limits"]]],
    ["/api/errors","Troubleshoot API errors","API & SDK / API reference / Errors and retries / Troubleshoot API errors",[["section-1867","Understand the response"],["section-1869","Common status codes"]]],
    ["/api/retries","Limit retries","API & SDK / API reference / Errors and retries / Limit retries",[]],
    ["/api/runtime/capabilities","Overview","API & SDK / API reference / Runtime / Overview",[["environment","Execution environment"]]],
    ["/api/runtime/capabilities/fetch","fetch","API & SDK / API reference / Runtime / fetch",[["fetch","fetch(input, init?)"],["network","Network scope and request options"],["proxy","Outbound proxy"],["response","Response"],["body","Body methods"],["abort","Cancellation and timeouts"],["http-service","Create an HTTP service"],["handler","Handler and parameters"],["wait-until","Background work"],["lifecycle","Run and lifecycle"]]],
    ["/api/runtime/capabilities/env","lexmount:env","API & SDK / API reference / Runtime / lexmount:env",[["env","Default export env"],["read","Read a variable"],["snapshot","Configuration and snapshots"],["http-handler","Read from an HTTP handler"]]],
    ["/api/runtime/capabilities/browser","lexmount:browser","API & SDK / API reference / Runtime / lexmount:browser",[["options","Shared options"],["management","Session management"],["create","browser.create(options?)"],["get","browser.get(sessionId, options?)"],["list","browser.list(options?)"],["destroy","browser.destroy(sessionId, options?)"],["session-info","SessionInfo"],["session","BrowserSession"],["get-info","session.getInfo(options?)"],["targets","session.targets(options?)"],["keepalive","session.keepalive(options?)"],["session-destroy","session.destroy(options?)"],["actions","Page actions"],["open-url","session.openUrl(url, options?)"],["eval","session.eval(expression, options?)"],["wait-selector","session.waitSelector(selector, options?)"],["wait-text","session.waitText(text, options?)"],["click","session.click(selector, options?)"],["fill","session.fill(selector, value, options?)"],["screenshot","session.screenshot(options?)"],["pdf","session.pdf(options?)"],["snapshot","session.snapshot(options?)"],["raw","session.raw(method, params?, options?)"],["errors","Errors and cleanup"]]],
    ["/api/runtime/capabilities/storage","lexmount:storage overview","API & SDK / API reference / Runtime / Storage / lexmount:storage overview",[["resources","Resources and associations"],["errors","StorageError"]]],
    ["/api/runtime/capabilities/storage/indexeddb","IndexedDB","API & SDK / API reference / Runtime / Storage / IndexedDB",[["idb-options","Keys, queries, and batch read options"],["idb-open","IndexedDB.open(name, version?)"],["idb-databases","IndexedDB.databases()"],["idb-cmp","IndexedDB.cmp(first, second)"],["idb-delete-database","IndexedDB.deleteDatabase(name)"],["idb-database","IDBDatabase"],["idb-transaction","IDBTransaction"],["idb-request","IDBRequest and IDBOpenDBRequest"],["idb-object-store","IDBObjectStore"],["idb-index","IDBIndex"],["idb-cursor","IDBCursor and IDBCursorWithValue"],["idb-key-range","IDBKeyRange"],["idb-limits","Transaction example and limits"]]],
    ["/api/runtime/capabilities/storage/object-storage","ObjectStorage","API & SDK / API reference / Runtime / Storage / ObjectStorage",[["object-storages","ObjectStorage.storages()"],["object-open","ObjectStorage.open(name)"],["object-put","storage.put(key, body, options?)"],["object-get","storage.get(key, options?)"],["object-head","storage.head(key)"],["object-delete","storage.delete(keyOrKeys)"],["object-list","storage.list(options?)"],["object-metadata","StorageObject, StorageObjectBody, and HttpMetadata"]]],
    ["/api/runtime/capabilities/storage/kv-storage","KVStorage","API & SDK / API reference / Runtime / Storage / KVStorage",[["kv-storages","KVStorage.storages()"],["kv-open","KVStorage.open(name)"],["kv-put","kv.put(key, value, options?)"],["kv-get","kv.get(key)"],["kv-delete","kv.delete(key)"],["kv-list","kv.list(options?)"]]],
    ["/api/runtime/capabilities/remote","lexmount:remote overview","API & SDK / API reference / Runtime / Remote clients / lexmount:remote overview",[["hosts","Host discovery"],["get-remote-hosts","getRemoteHosts()"],["remote-hosts","remoteHosts"],["permissions","Client permissions"],["errors","Errors and resource release"]]],
    ["/api/runtime/capabilities/remote/fs","host.fs","API & SDK / API reference / Runtime / Remote clients / host.fs",[["read-file","host.fs.readFile(path)"],["read-text-file","host.fs.readTextFile(path)"],["read-dir","host.fs.readDir(path)"],["stat","host.fs.stat(path)"],["write-file","host.fs.writeFile(path, data, options?)"],["write-text-file","host.fs.writeTextFile(path, data, options?)"],["mkdir","host.fs.mkdir(path, options?)"],["remove","host.fs.remove(path, options?)"]]],
    ["/api/runtime/capabilities/remote/fetch","host.fetch","API & SDK / API reference / Runtime / Remote clients / host.fetch",[["hostfetchinput-options","host.fetch(input, options?)"]]],
    ["/api/runtime/capabilities/remote/process","host.process","API & SDK / API reference / Runtime / Remote clients / host.process",[["process-list","host.process.list()"],["process-get","host.process.get(pid)"],["process-info","ProcessInfo"],["exec","host.process.exec(command)"],["spawn","host.process.spawn(command)"],["kill","child.kill()"]]],
    ["/api/runtime/capabilities/remote/tcp","host.tcp","API & SDK / API reference / Runtime / Remote clients / host.tcp",[["tcp-connect","host.tcp.connect(options)"],["tcp-listen","host.tcp.listen(options?)"],["tcp-connection","TcpConnection"],["tcp-listener","TcpListener"]]],
    ["/api/runtime/capabilities/remote/http","host.http","API & SDK / API reference / Runtime / Remote clients / host.http",[["http-serve","host.http.serve(options)"],["http-server","HttpServer"]]],
    ["/api/sdks","SDK overview","API & SDK / SDK reference / Installation and setup / SDK overview",[["section-1879","Select runtime environment"],["section-1882","Configure project credentials"]]],
    ["/python-sdk/quickstart","Python SDK Quickstart","API & SDK / SDK reference / Python SDK / Python SDK Quickstart",[["1-install","Install"],["2-configure-credentials","Configure credentials"],["section-1891","Initialize the client"],["3-create-and-control-chromium","Create and control Chromium"],["4-create-moli","Create Moli"],["5-know-the-defaults","Know the defaults"],["6-select-a-region","Select a region"],["troubleshooting","Troubleshooting"]]],
    ["/python-sdk/capabilities","Python SDK Capabilities and methods","API & SDK / SDK reference / Python SDK / Python SDK Capabilities and methods",[["client-and-regions","Client and regions"],["sessions","Sessions"],["create-options","Create options"],["automatic-captcha-processing","Automatic CAPTCHA processing"],["read-list-targets-and-close","Read, list, targets, and close"],["downloads","Downloads"],["local-proxy-tunnels","Local Proxy Tunnels"],["contexts","Contexts"],["extensions","Extensions"],["cdp-helpers-and-integrated-authentication","CDP helpers and integrated authentication"],["errors-and-logs","Errors and logs"],["opt-in-quality-reporting","Opt-in quality reporting"],["browser-agent","Browser Agent"],["setup","Setup"],["run-a-task","Run a task"],["reuse-a-saved-agent","Reuse a saved Agent"],["manage-resources","Manage resources"],["recovery-and-errors","Recovery and errors"],["async-client","Async client"],["captcha-usage","Automatic CAPTCHA processing"]]],
    ["/python-sdk/examples","Python SDK Examples","API & SDK / SDK reference / Python SDK / Python SDK Examples",[["setup","Set up the project"],["start-here","Run your first example"],["browser-agent","Browser Agent"],["persistent-state-and-extensions","Persistent contexts and extensions"],["network-region-and-connection","Network, regions and connections"],["runtime-shape-and-diagnostics","Window size and diagnostics"],["local-network-proxy-demo","Local network proxy"],["safe-cleanup","Clean up resources"]]],
    ["/nodejs-sdk/quickstart","Node.js SDK Quickstart","API & SDK / SDK reference / Node.js SDK / Node.js SDK Quickstart",[["1-install","Install"],["2-configure-credentials","Configure credentials"],["section-1904","Initialize the client"],["3-create-and-control-chromium","Create and control Chromium"],["4-create-moli","Create Moli"],["5-know-the-defaults","Know the defaults"],["6-select-a-region","Select a region"],["troubleshooting","Troubleshooting"]]],
    ["/nodejs-sdk/capabilities","Node.js SDK Capabilities and methods","API & SDK / SDK reference / Node.js SDK / Node.js SDK Capabilities and methods",[["client-and-regions","Client and regions"],["sessions","Sessions"],["create-options","Create options"],["automatic-captcha-processing","Automatic CAPTCHA processing"],["read-list-targets-and-close","Read, list, targets, and close"],["downloads","Downloads"],["local-proxy-tunnels","Local Proxy Tunnels"],["contexts","Contexts"],["extensions","Extensions"],["cdp-helpers-and-integrated-authentication","CDP helpers and integrated authentication"],["errors-and-logs","Errors and logs"],["browser-agent","Browser Agent"],["setup","Setup"],["run-a-task","Run a task"],["reuse-a-saved-agent","Reuse a saved Agent"],["manage-resources","Manage resources"],["recovery-and-errors","Recovery and errors"],["captcha-usage","Automatic CAPTCHA processing"]]],
    ["/nodejs-sdk/examples","Node.js SDK Examples","API & SDK / SDK reference / Node.js SDK / Node.js SDK Examples",[["setup","Set up the project"],["browser-creation-and-connection","Run your first example"],["browser-agent","Browser Agent"],["persistent-contexts","Persistent contexts"],["extensions-and-proxies","Extensions and proxies"],["runtime-shape-and-diagnostics","Window size"],["local-network-proxy-demo","Local network proxy"],["cleanup","Clean up resources"]]],
    ["/sdk/sessions","Browser sessions","API & SDK / SDK reference / Resources and methods / Browser sessions",[["section-1914","Create a session"],["section-1917","Common creation options"],["section-1920","Wait for session readiness"],["section-1924","Query and end session"],["section-1928","Select service region"],["section-1937","Find sessions by business task"]]],
    ["/sdk/profiles","Profiles and extensions","API & SDK / SDK reference / Resources and methods / Profiles and extensions",[["section-1941","Manage profiles"],["section-1948","Manage browser extensions"]]],
    ["/sdk/files","File downloads and session recordings","API & SDK / SDK reference / Resources and methods / File downloads and session recordings",[["section-1954","Reads the downloaded file"],["section-1958","Query recording"]]],
    ["/sdk/agent-usage","Agent runs and project usage","API & SDK / SDK reference / Resources and methods / Agent runs and project usage",[["section-1964","Track Browser Agent tasks"],["section-1968","Query Web Fetch usage"],["section-1970","Python"],["section-1973","Node.js"]]],
    ["/sdk/agents","Manage agents and control runs","API & SDK / SDK reference / Resources and methods / Manage agents and control runs",[["section-1979","Manage agents"],["section-1986","Initiate a run using a reference image"],["section-1990","Pause and resume"],["section-1997","Complete human assistance"]]],
    ["/sdk/errors","Handle errors and release resources","API & SDK / SDK reference / Error handling / Handle errors and release resources",[["section-2005","Verify the original session by ID"],["section-2008","Python"],["section-2011","Node.js"],["section-2014","Identify common errors"],["section-2016","Confirm that resources have been released"]]],
    ["/sdk/versions","Check your SDK version","API & SDK / SDK reference / Versions and upgrades / Check your SDK version",[["section-2023","Example version and feature comparison"]]],
    ["/sdk/upgrade","Upgrade or roll back","API & SDK / SDK reference / Versions and upgrades / Upgrade or roll back",[["section-2027","Validate in an isolated environment"],["section-2030","Verify the upgrade result"]]],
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
