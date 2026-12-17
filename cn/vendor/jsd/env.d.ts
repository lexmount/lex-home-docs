/** Variables explicitly supplied for this execution; host process variables are excluded. */
declare module "lexmount:env" {
  /** Frozen snapshot. Missing keys return undefined; values are always strings. */
  const env: Readonly<Record<string, string | undefined>>;
  export default env;
}
