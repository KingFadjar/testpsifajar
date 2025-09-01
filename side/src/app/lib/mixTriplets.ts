export function mixTriplets(colors: string[], items: string[], promos: string[]): string[] {
    const n = Math.max(colors.length, items.length, promos.length);
    const cap = (s:string) => s ? s[0].toUpperCase()+s.slice(1) : s;
    const lower = (s:string) => (s ?? "").toLowerCase();
    const out: string[] = [];
    for (let i=0; i<n; i++) {
      const item = cap(items[i % items.length] ?? "");
      const clr  = colors[i % colors.length] ?? "";
      const prm  = promos[i % promos.length] ?? "";
      const clrOut = i === 0 ? cap(clr) : lower(clr);
      out.push(`${item} ${clrOut} ${prm}`.trim());
    }
    return out;
  }
  