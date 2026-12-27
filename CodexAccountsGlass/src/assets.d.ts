declare module "*.png" {
  const source: string;
  export default source;
}

declare module "*.svg" {
  const source: string;
  export default source;
}

declare module "*.svg?raw" {
  const source: string;
  export default source;
}
declare module "*.webp" { const url: string; export default url }
