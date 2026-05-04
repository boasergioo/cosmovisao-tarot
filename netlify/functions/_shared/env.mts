export function getEnv(name: string) {
  return globalThis.Netlify?.env.get(name) || process.env[name] || "";
}
