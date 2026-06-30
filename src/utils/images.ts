export function formatImageUrl(input?: string | null): string {
  if (!input) return ''
  if (input.startsWith('http')) return input
  return 'http://127.0.0.1:8000/' + input.replace(/^\/+/, '')
}
