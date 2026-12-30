export type SearchView = 'results' | 'files' | 'similar' | 'empty' | 'filters'

export function resolveSearchView(query: string): SearchView {
  const q = query.trim().toLowerCase()
  if (!q) return 'results'
  if (q.includes('.zip') || q.includes('raw_interim') || q.includes('archive_2026')) {
    return 'empty'
  }
  if (q.includes('similar')) return 'similar'
  if (
    q.includes('renal') ||
    q.includes('filename') ||
    q.includes('documents mentioning') ||
    q.includes('dose escalation and safety')
  ) {
    return 'files'
  }
  if (q.includes('filter')) return 'filters'
  return 'results'
}

export function highlightTerms(query: string): string[] {
  const stop = new Set([
    'find',
    'projects',
    'related',
    'to',
    'the',
    'a',
    'an',
    'and',
    'or',
    'of',
    'for',
    'files',
    'show',
    'me',
    'all',
    'containing',
    'even',
    'if',
    'i',
    "don't",
    'remember',
    'exact',
    'filename',
    'documents',
    'mentioning',
    'project',
    'similar',
  ])
  return query
    .replace(/["']/g, ' ')
    .split(/[^A-Za-z0-9+-]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 2 && !stop.has(part.toLowerCase()))
}
