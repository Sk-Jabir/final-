import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow border">
        <h1 className="text-2xl font-bold mb-2">Welcome to AIUB Course Registration</h1>
        <p className="text-gray-600 mb-4">
          Review your academic profile and the 4 registration rules before adding courses.
        </p>
        <div className="space-y-1 text-sm">
          <p>
            <span className="font-semibold">Student Name:</span> {student.name}
          </p>
          <p>
            <span className="font-semibold">Student ID:</span> {student.id}
          </p>
          <p>
            <span className="font-semibold">Completed Courses:</span>{" "}
            {student.completed.length > 0 ? student.completed.join(", ") : "None"}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-bold mb-3">Registration Rules (Checked in Order)</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>
            <span className="font-semibold">No duplicate:</span> You cannot register for a course you
            have already added.
          </li>
          <li>
            <span className="font-semibold">Prerequisite:</span> You must have completed every
            prerequisite course.
          </li>
          <li>
            <span className="font-semibold">Seat limit:</span> Enrolled students must be fewer than{" "}
            {MAX_SEATS}.
          </li>
          <li>
            <span className="font-semibold">Credit limit:</span> Total registered credits cannot
            exceed {MAX_CREDITS}.
          </li>
        </ol>
      </div>

      <div>
        <Link
          href="/registration/register"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2.5 rounded"
        >
          Start Registration
        </Link>
      </div>
    </div>
  );
}
