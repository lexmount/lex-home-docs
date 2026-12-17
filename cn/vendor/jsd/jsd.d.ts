/// <reference path="./remote.d.ts" />
/// <reference path="./browser.d.ts" />
/// <reference path="./env.d.ts" />
/// <reference path="./storage.d.ts" />
/// <reference path="./binary.d.ts" />
/// <reference lib="webworker" />

/**
 * Provide global, builtin module, and default-export HTTP handler types.
 *
 * The `webworker` library supplies editor types; see docs/usage.md for supported APIs.
 */

interface JsdFetchOptions extends RequestInit {
  /** Route this HTTP(S) request and its redirects through the configured proxy. */
  useProxy?: boolean;
}

declare function fetch(input: RequestInfo | URL, init?: JsdFetchOptions): Promise<Response>;

interface JsdExecutionContext {
  /**
   * Register work that may outlive the response. Rejections are logged.
   * CLI `serve` waits during graceful shutdown, within its shutdown deadline.
   * Task cancellation, replacement, timeout, or shutdown can interrupt it.
   */
  waitUntil(promise: PromiseLike<unknown>): void;
}

interface JsdWorker {
  /**
   * Handle requests for CLI serve and automatic task HTTP entries.
   * The default export object is preserved as `this`.
   */
  fetch(
    request: Request,
    /** The runtime supplies a frozen empty object. */
    env: Readonly<Record<string, never>>,
    ctx: JsdExecutionContext,
  ): Response | Promise<Response>;
}

declare const jsd: {
  /** Expose readonly arguments after CLI `--`; task mode provides an empty array. */
  readonly args: readonly string[];
};
