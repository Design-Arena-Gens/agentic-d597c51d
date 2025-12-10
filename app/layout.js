export const metadata = {
  title: 'Wallpaper Generator',
  description: 'Create beautiful custom wallpapers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
