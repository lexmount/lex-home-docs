/** Cloud browsers execute from jsd using the current submission's identity. */
declare module "lexmount:browser" {
  export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
  export interface BrowserError extends Error { readonly name: "BrowserError"; readonly code: string }
  export interface TimeoutOptions { /** Milliseconds; positive integer, at most 86400000. */ timeoutMs?: number }
  export interface SessionOptions extends TimeoutOptions { regionId?: string }
  export interface ActionOptions extends TimeoutOptions {
    /**
     * Select an existing page; a missing, closed, or non-page target fails.
     * Omit to use the first page, creating a blank page if none exists.
     */
    targetId?: string;
  }
  export interface CreateOptions extends SessionOptions {
    browserMode?: "normal" | "light";
    contextId?: string;
    contextMode?: "read_write" | "read_only";
    contextDescription?: string;
    weakLock?: boolean;
    officialProxy?: boolean;
    localProxyTunnelId?: string;
    customImageId?: string;
    windowSize?: string;
    downloads?: boolean;
    recording?: boolean;
    extensionIds?: string[];
  }
  /** Metadata follows the browser API's snake_case result format; credentials and CDP URLs are omitted. */
  export interface SessionInfo {
    session_id: string;
    status: string;
    project_id?: string;
    browser_mode?: string;
    region_id?: string | null;
    context_id?: string | null;
    context_description?: string | null;
    context_display_name?: string | null;
    created_at?: Json;
    closed_at?: Json;
    create_error?: string | null;
  }
  export interface SessionList {
    sessions: SessionInfo[];
    pagination?: { currentPage: number; pageSize: number; totalCount: number; totalPages: number; activeCount: number; closedCount: number };
  }
  export interface Target { id: string; type: string; title: string; url: string }
  export interface WaitTextOptions extends ActionOptions {
    selector?: string;
    state?: "present" | "absent";
    exact?: boolean;
    caseSensitive?: boolean;
    includeHidden?: boolean;
    pollMs?: number;
  }
  export interface WaitTextResult {
    found: boolean; matched: boolean; state: "present" | "absent"; text: string;
    selector: string | null; exact: boolean; case_sensitive: boolean; include_hidden: boolean;
    waited_ms: number; timeout_ms: number; poll_ms: number; candidate_count: number;
    element: Json; timed_out: boolean;
  }
  export interface BrowserSession {
    readonly sessionId: string;
    getInfo(options?: TimeoutOptions): Promise<SessionInfo>;
    targets(options?: TimeoutOptions): Promise<{ session_id: string; targets: Target[] }>;
    keepalive(options?: TimeoutOptions & { intervalMs?: number; durationMs?: number; stopOnInactive?: boolean }): Promise<{ session_id: string; checks: number; snapshots: SessionInfo[] }>;
    /** Wait for confirmed closure. Default timeout: 180000 ms. */
    destroy(options?: TimeoutOptions): Promise<void>;
    openUrl(url: string, options?: ActionOptions): Promise<{ navigation: Json; url: string; title: string }>;
    eval(expression: string, options?: ActionOptions): Promise<Json>;
    waitSelector(selector: string, options?: ActionOptions): Promise<{ found: true; selector: string }>;
    /** Returns timed_out rather than throwing when the text condition is not reached. */
    waitText(text: string, options?: WaitTextOptions): Promise<WaitTextResult>;
    click(selector: string, options?: ActionOptions): Promise<true>;
    fill(selector: string, value: string, options?: ActionOptions): Promise<true>;
    screenshot(options?: ActionOptions & { fullPage?: boolean }): Promise<Uint8Array>;
    pdf(options?: ActionOptions & { printBackground?: boolean }): Promise<Uint8Array>;
    snapshot(options?: ActionOptions): Promise<Json>;
    raw(method: string, params?: Record<string, Json>, options?: ActionOptions): Promise<Json>;
  }
  export interface Browser {
    /**
     * Default timeout: 600000 ms. The runtime attempts to reclaim created
     * sessions when execution ends. The management host must reclaim any
     * sessions left open afterward.
     */
    create(options?: CreateOptions): Promise<BrowserSession>;
    /** Attaching to an existing session does not transfer ownership or enable automatic destruction. */
    get(sessionId: string, options?: SessionOptions): Promise<BrowserSession>;
    list(options?: SessionOptions & { status?: "active" | "closed" }): Promise<SessionList>;
    destroy(sessionId: string, options?: SessionOptions): Promise<void>;
  }
  export const browser: Browser;
  export default browser;
}
