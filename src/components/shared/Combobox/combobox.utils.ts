/**
 * Prefix-based search filter for cmdk SearchBox.
 * Returns 1 (visible) when the value or any keyword starts with the query.
 */
export function prefixFilter(value: string, search: string, keywords?: string[]): number {
  const query = search.trim().toLowerCase()
  if (!query) return 1
  const haystacks = [value, ...(keywords ?? [])]
    .map(s => s.trim().toLowerCase())
    .filter(Boolean)
  return haystacks.some(s => s.startsWith(query)) ? 1 : 0
}
