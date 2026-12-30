import { highlightTerms } from '../lib/search'

type HighlightProps = {
  text: string
  query: string
}

export function Highlight({ text, query }: HighlightProps) {
  const terms = highlightTerms(query)
  if (terms.length === 0) return <>{text}</>

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'ig')
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, index) =>
        !part ? null : terms.some((term) => part.toLowerCase() === term.toLowerCase()) ? (
          <mark key={`${part}-${index}`}>{part}</mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  )
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
