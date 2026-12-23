/// <reference lib="webworker" />

/** Persistent storage APIs configured by the host. */
declare module "lexmount:storage" {
  /** The same IndexedDB factory exposed as globalThis.indexedDB. */
  export const IndexedDB: IDBFactory;

  export interface KVPutOptions {
    /** Future Unix timestamp in seconds; mutually exclusive with expirationTtl. */
    expiration?: number;
    /** Positive integer seconds; measured using the PostgreSQL clock. */
    expirationTtl?: number;
  }
  export interface KVListOptions {
    prefix?: string;
    /** Pass a previous page's cursor with the same store and prefix. */
    cursor?: string;
    /** 1–1000, defaults to 1000. */
    limit?: number;
  }
  export interface KVPage {
    keys: { name: string; expiration?: number }[];
    truncated: boolean;
    cursor: string | null;
  }
  export interface NamedKVStorage {
    readonly name: string;
    /** Converted with String(value), then validated as Unicode without NUL and at most 1 MiB of UTF-8 text. Omitted expiration clears an old TTL. */
    put(key: string, value: unknown, options?: KVPutOptions): Promise<void>;
    /** Missing and expired keys return null. */
    get(key: string): Promise<string | null>;
    delete(key: string): Promise<void>;
    list(options?: KVListOptions): Promise<KVPage>;
  }
  export interface KVStorageFactory {
    /** Open an existing store associated by the host. Never creates a store. */
    open(name: string): Promise<Readonly<NamedKVStorage>>;
    storages(): Promise<{ id: string; name: string }[]>;
  }
  export const KVStorage: Readonly<KVStorageFactory>;

  export interface HttpMetadata {
    contentType?: string;
    contentLanguage?: string;
    contentDisposition?: string;
    contentEncoding?: string;
    cacheControl?: string;
  }
  export interface PutOptions {
    httpMetadata?: HttpMetadata;
    /** ASCII header-safe names and values; keys are normalized to lowercase by COS. */
    customMetadata?: Record<string, string>;
  }
  export interface StorageObject {
    key: string;
    size: number;
    etag: string;
    httpEtag: string;
    /** Available on get/head/list; PUT does not return Last-Modified. */
    uploaded?: Date;
    httpMetadata: HttpMetadata;
    customMetadata: Record<string, string>;
    contentRange?: string;
    writeHttpMetadata(headers: Headers): void;
  }
  export interface StorageObjectBody extends StorageObject {
    readonly body: ReadableStream<Uint8Array>;
    readonly bodyUsed: boolean;
    arrayBuffer(): Promise<ArrayBuffer>;
    text(): Promise<string>;
    json<T = unknown>(): Promise<T>;
    blob(): Promise<Blob>;
  }
  export type ObjectRange = { offset?: number; length?: number; suffix?: never } | { suffix: number; offset?: never; length?: never };
  export interface ListOptions {
    prefix?: string;
    /** Pass the previous page's cursor with the same prefix and delimiter. */
    cursor?: string;
    delimiter?: string;
    /** 1–1000, defaults to 1000. */
    limit?: number;
  }
  export interface ObjectPage {
    objects: StorageObject[];
    delimitedPrefixes: string[];
    truncated: boolean;
    cursor: string | null;
  }
  export class StorageError extends Error {
    readonly code: string;
    readonly status: number;
    readonly requestId: string;
  }
  export interface ObjectStorage {
    /** Buffered single-part upload, at most 64 MiB. */
    put(key: string, body: BodyInit | null, options?: PutOptions): Promise<StorageObject>;
    /** Returns null for a missing key. Consume or cancel the returned body. */
    get(key: string, options?: { range?: ObjectRange }): Promise<StorageObjectBody | null>;
    head(key: string): Promise<StorageObject | null>;
    /** Idempotent; arrays accept up to 1000 keys and are not atomic. */
    delete(key: string | string[]): Promise<void>;
    list(options?: ListOptions): Promise<ObjectPage>;
  }
  export interface NamedObjectStorage extends ObjectStorage {
    readonly name: string;
  }
  export interface ObjectStorageFactory {
    /** Open an existing store associated by the host. Never creates a store. */
    open(name: string): Promise<Readonly<NamedObjectStorage>>;
    /** Only stores explicitly associated with this instance are listed. */
    storages(): Promise<{ id: string; name: string }[]>;
  }
  /** Select a named store with open() before reading or writing objects. */
  export const ObjectStorage: Readonly<ObjectStorageFactory>;
}
