import { appDisclaimer } from "../lib/disclaimer";

export function Disclaimer({ compact = false }) {
  return <p className={compact ? "disclaimer compact" : "disclaimer"}>{appDisclaimer}</p>;
}
