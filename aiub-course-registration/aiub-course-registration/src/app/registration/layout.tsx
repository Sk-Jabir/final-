import type { ReactNode } from "react";
import Link from "next/link";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-blue-950 text-white px-6 py-4 shadow">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span className="font-bold text-lg">AIUB Course Registration</span>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/registration" className="hover:underline">
              Home
            </Link>
            <Link href="/registration/courses" className="hover:underline">
              Courses
            </Link>
            <Link href="/registration/courses/CSC-2106" className="hover:underline">
              Course Detail
            </Link>
            <Link href="/registration/register" className="hover:underline">
              Register
            </Link>
          </div>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto p-6">{children}</main>
    </div>
  );
}
