"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader } from 'lucide-react'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to documentation page
    router.push('/documentation')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <Loader className="w-8 h-8 animate-spin text-text-secondary mx-auto mb-4" />
        <p className="text-text-secondary">Redirecting to documentation...</p>
      </div>
    </div>
  )
}
