import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Royal Foam Ghana - Premium Furniture & Home Decor',
  description: 'Discover premium quality furniture, mattresses, and home decor at Royal Foam Ghana. Transform your space with our elegant and comfortable furniture collections.',
  keywords: 'furniture, mattresses, home decor, Ghana, Royal Foam, sofas, chairs, beds, tables',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
