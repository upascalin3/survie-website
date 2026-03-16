import type React from "react"
import Link from "next/link"
import Image from "next/image"

export default function RegisterHospitalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="py-4 px-6 md:px-12 border-b border-gray-200">
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold ml-2 text-black">
            Sur<span className="text-custom-teal">vie</span>
          </span>
        </Link>
      </header>

      <main className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">Hospital Registration</h1>
          {children}
        </div>
      </main>
    </div>
  )
}

