const NBSP = '\u00a0';

/**
 * Polish typesetting rules applied to every visible string:
 * a one-letter word never ends a line, and numbers stay with their units.
 */
export function pl(text: string): string {
  let out = text;
  // Two passes so that neighbouring one-letter words ("a w domu") are both caught
  for (let pass = 0; pass < 2; pass++) {
    out = out.replace(/(^|[\s(„])([aiouwzAIOUWZ]) (?=\S)/g, `$1$2${NBSP}`);
  }
  return out
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
    .replace(/(\d) (?=(?:zł|kWh|kW|m³|dni|lat|r\.))/g, `$1${NBSP}`);
}
