import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LogoutButton from '@/components/LogoutButton'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-neutral-950">
      <header className="border-b border-neutral-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-white">GroqChat</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-400">{user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Welcome to GroqChat</h2>
          <p className="text-neutral-400 max-w-md mx-auto">
            You are successfully logged in. Start building your chat application from here.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Fast</h3>
            <p className="text-sm text-neutral-400">
              Built with Next.js and optimized for performance.
            </p>
          </div>
          <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Secure</h3>
            <p className="text-sm text-neutral-400">
              Authentication powered by Supabase.
            </p>
          </div>
          <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Modern</h3>
            <p className="text-sm text-neutral-400">
              Clean, monochrome design with Tailwind CSS.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
