/**
 * Provide types for asynchronous capabilities on a remote client.
 *
 * Errors use `name` and `code` on `Error` objects; names such as `RemoteFsError`
 * are not exported constructors. With a configured capability, the first import
 * queries hosts and can reject.
 */

declare module "lexmount:remote" {
  export interface DirEntry {
    readonly name: string;
    readonly isFile: boolean;
    readonly isDirectory: boolean;
    readonly isSymlink: boolean;
  }
  /** The `stat` method follows permitted links; unavailable timestamps are `null`. */
  export interface FileInfo {
    readonly isFile: boolean;
    readonly isDirectory: boolean;
    readonly isSymlink: boolean;
    /** Measure the file size in bytes. */
    readonly size: number;
    readonly mtime: Date | null;
    readonly atime: Date | null;
    readonly birthtime: Date | null;
  }
  export interface WriteOptions {
    /**
     * Defaults to `true`; `false` requires an existing file.
     * Parent directories are not created.
     */
    create?: boolean;
    /** Defaults to `false`, which truncates an existing file; `true` appends. */
    append?: boolean;
  }
  export interface RecursiveOptions {
    /** Defaults to `false`. */
    recursive?: boolean;
  }
  /** Use the client's native path syntax; relative paths start at its startup directory. */
  export interface RemoteFileSystem {
    /** Buffer a complete file in JS memory. */
    readFile(path: string): Promise<Uint8Array>;
    /** Decode UTF-8, replacing malformed sequences. */
    readTextFile(path: string): Promise<string>;
    /**
     * Open lazily on the first `next()` call.
     * Calling `return()`, breaking iteration, or exhausting it closes the cursor.
     */
    readDir(path: string): AsyncIterableIterator<DirEntry>;
    stat(path: string): Promise<FileInfo>;
    /** Chunked writes take effect immediately; failures do not roll them back. */
    writeFile(path: string, data: Uint8Array, options?: WriteOptions): Promise<void>;
    /** Encode UTF-8 and use the same write options as `writeFile`. */
    writeTextFile(path: string, data: string, options?: WriteOptions): Promise<void>;
    mkdir(path: string, options?: RecursiveOptions): Promise<void>;
    remove(path: string, options?: RecursiveOptions): Promise<void>;
  }
  export interface RemoteFetchOptions {
    /** Defaults to `GET`; `GET` and `HEAD` cannot carry a body. */
    method?: string;
    headers?: HeadersInit;
    /** Buffer the full upload; `ReadableStream` and `FormData` are not accepted. */
    body?: string | Uint8Array | ArrayBuffer | null;
    /** Reject with `signal.reason` on abort and close the remote response cursor. */
    signal?: AbortSignal;
    /** Defaults to `follow`; every redirect target also needs client authorization. */
    redirect?: RequestRedirect;
  }
  export interface ProcessInfo {
    readonly pid: number;
    readonly parentPid: number | null;
    readonly name: string | null;
    readonly exe: string | null;
    readonly commandLine: readonly string[] | null;
    readonly status: string | null;
    /** Report the process start time on the client, or `null` if unavailable. */
    readonly startTime: Date | null;
    /** Measure CPU usage as a percentage; one fully utilized logical core is 100%. */
    readonly cpuUsage: number | null;
    /** Measure resident memory in bytes. */
    readonly memoryBytes: number | null;
  }
  export interface RemoteProcess {
    /**
     * Sample one PID-sorted snapshot on the first `next()` call.
     * Calling `return()` or breaking iteration releases it.
     */
    list(): AsyncIterableIterator<ProcessInfo>;
    /** Return `null` if the process is absent or no longer visible. */
    get(pid: number): Promise<ProcessInfo | null>;
    /**
     * Execute a shell command, send stdin EOF, and buffer both outputs.
     * A nonzero exit code is returned as a result.
     */
    exec(command: string): Promise<ProcessResult>;
    /**
     * Start a shell with the client's cwd and environment.
     * Consume stdout and stderr concurrently.
     */
    spawn(command: string): Promise<ChildProcess>;
  }
  export interface ProcessStatus {
    readonly exitCode: number | null;
    /** Report the Unix signal number, or `null` for normal exits and on Windows. */
    readonly signal: number | null;
  }
  export interface ProcessResult extends ProcessStatus {
    readonly stdout: Uint8Array;
    readonly stderr: Uint8Array;
  }
  /**
   * Release the cursor after status, both outputs, and submitted stdin operations finish.
   * The operation completing this set waits for cleanup and reports cleanup failures.
   */
  export interface ChildProcess {
    readonly pid: number;
    readonly commandLine: string;
    /** Read raw bytes with backpressure; cancellation closes only this output pipe. */
    readonly stdout: ReadableStream<Uint8Array>;
    /** Read raw bytes with backpressure; cancellation closes only this output pipe. */
    readonly stderr: ReadableStream<Uint8Array>;
    /** Calling `close()` sends EOF; `abort()` closes the input pipe. */
    readonly stdin: WritableStream<Uint8Array>;
    /**
     * Resolve with the shell exit status; output may still need to be drained.
     * Reject on remote failure or cleanup before the status becomes available.
     */
    readonly status: Promise<ProcessStatus>;
    /**
     * Forcefully stop the process group/job and wait for the child to be reaped.
     * Descendants can still be stopped after `status` resolves, until cursor release.
     */
    kill(): Promise<void>;
  }
  export interface TcpAddress { readonly hostname: string; readonly port: number }
  export interface TcpListenOptions {
    /** Defaults to `127.0.0.1` on the client. */
    hostname?: string;
    /** Defaults to `0` for TCP and `8080` for HTTP; `0` selects a free port. */
    port?: number;
  }
  export interface TcpConnectOptions {
    /** Defaults to `127.0.0.1` on the client. */
    hostname?: string;
    /** Require a port from 1 through 65535. */
    port: number;
  }
  export interface TcpConnection {
    readonly localAddr: Readonly<TcpAddress>;
    readonly remoteAddr: Readonly<TcpAddress>;
    /** Calling `cancel()` closes the entire connection. */
    readonly readable: ReadableStream<Uint8Array>;
    /**
     * Calling `close()` sends write EOF only; `abort()` closes the entire connection.
     * Remote write failures close the connection while preserving the original error.
     */
    readonly writable: WritableStream<Uint8Array>;
    /** Resolve when the connection ends, or reject on a remote failure. */
    readonly closed: Promise<void>;
    /** Close the entire connection; repeated calls are safe. */
    close(): Promise<void>;
  }
  export interface TcpListener extends AsyncIterable<TcpConnection> {
    readonly addr: Readonly<TcpAddress>;
    readonly finished: Promise<void>;
    /**
     * Allow one pending `accept()` call at a time; return `null` after explicit close.
     * Listener failures reject acceptance and iteration with the original remote error.
     * Breaking iteration closes the listener.
     */
    accept(): Promise<TcpConnection | null>;
    /** Stop accepting; existing connections remain independent. */
    close(): Promise<void>;
  }
  export interface RemoteTcp {
    connect(options: TcpConnectOptions): Promise<TcpConnection>;
    listen(options?: TcpListenOptions): Promise<TcpListener>;
  }
  export interface HttpServerOptions extends TcpListenOptions {
    /**
     * Run in jsd with the original incoming method, including TRACE/TRACK.
     * `request.signal` reports remote disconnects, and errors produce HTTP 500.
     */
    fetch(request: Request): Response | Promise<Response>;
  }
  export interface HttpServer {
    readonly addr: Readonly<TcpAddress>;
    /**
     * Resolve after the listener and all accepted requests and response bodies finish.
     * Reject with the first transport or cleanup failure after releasing resources.
     */
    readonly finished: Promise<void>;
    /**
     * Stop accepting and drain responses; repeated calls are safe.
     * Report the same transport or cleanup failure as `finished`.
     * Do not await shutdown from the request being drained.
     */
    shutdown(): Promise<void>;
  }
  export interface RemoteHttp {
    /** Listen for plain HTTP/1.1 on the client without publishing a task application URL. */
    serve(options: HttpServerOptions): Promise<HttpServer>;
  }
  /** System information sampled on registration/reconnection; unavailable fields are null. */
  export interface RemoteHostInfo {
    readonly id: string;
    readonly os: "Windows" | "Linux" | "macOS" | null;
    /** Distribution/product and release, e.g. Ubuntu 24.04 or Windows 11 Pro (build 26100). */
    readonly osVersion: string | null;
    readonly hostname: string | null;
    /** System uptime in seconds, estimated from the registration sample and elapsed time. */
    readonly uptimeSeconds: number | null;
    readonly cpuModel: string | null;
    /** Total physical memory in bytes. */
    readonly totalMemoryBytes: number | null;
    /** Visible physical whole-disk capacity in bytes, including unpartitioned space. */
    readonly totalDiskBytes: number | null;
  }
  export interface RemoteHost {
    readonly id: string;
    readonly fs: RemoteFileSystem;
    /** Fetch from the client; HTTP error statuses resolve to a native `Response`. */
    readonly fetch: (input: string | URL, options?: RemoteFetchOptions) => Promise<Response>;
    readonly process: RemoteProcess;
    readonly tcp: RemoteTcp;
    readonly http: RemoteHttp;
  }
  /**
   * Expose a readonly map refreshed on configured import and each explicit `getRemoteHosts()` call.
   */
  export const remoteHosts: Readonly<Record<string, RemoteHost>>;
  /** Return online host information and refresh the map; reject with `remote_unavailable` when unconfigured. */
  export function getRemoteHosts(): Promise<RemoteHostInfo[]>;
}
