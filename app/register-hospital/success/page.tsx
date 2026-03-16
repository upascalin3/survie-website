import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function RegistrationSuccess() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle className="w-16 h-16 text-green-500" />
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-4">Registration Submitted Successfully</h2>

      <p className="text-gray-600 mb-8">
        Thank you for registering your hospital with Survie. Your application has been submitted and is pending review.
        You will receive an email notification once your registration has been approved.
      </p>

      <div className="flex justify-center">
        <Link
          href="/"
          className="bg-custom-teal text-white px-6 py-3 rounded-full hover:bg-custom-teal-dark transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  )
}

