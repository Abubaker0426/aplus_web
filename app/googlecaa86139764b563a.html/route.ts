export function GET() {
  return new Response('google-site-verification: googlecaa86139764b563a.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
