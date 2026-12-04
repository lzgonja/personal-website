declare module "topojson-client" {
  export function feature(topology: unknown, object: unknown): unknown;
  export function merge(topology: unknown, objects: unknown[]): unknown;
}
