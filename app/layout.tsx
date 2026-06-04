import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Freelance Contract Scanner — Spot Red Flags Instantly',
  description: 'AI-powered contract analysis for freelancers. Highlight payment terms, liability issues, IP ownership, and missing standard clauses before you sign.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="831ed9db-e25f-4289-897f-216686a69e59"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
