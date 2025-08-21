import './globals.css'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kakuyomu Lite',
  description: 'Clon ligero de Kakuyomu con Next.js + Tailwind',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-900 text-white">{children}</body>
    </html>
  )
}