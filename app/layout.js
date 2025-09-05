import Sidebar from './components/Sidebar'
import './globals.css'


export const metadata = {
  title: 'Brain Tumor Detection',
  description: 'Tumor detection UI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-900 flex">
        <Sidebar />
        <main className="flex-1 flex flex-col">
          <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-center px-6">
            <h1 className="text-xl font-semibold"></h1>
          </header>
          {children}
        </main>
      </body>
    </html>
  )
}
