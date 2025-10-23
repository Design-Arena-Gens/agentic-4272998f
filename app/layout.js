export const metadata = {
  title: 'Calendar App',
  description: 'A beautiful interactive calendar application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
