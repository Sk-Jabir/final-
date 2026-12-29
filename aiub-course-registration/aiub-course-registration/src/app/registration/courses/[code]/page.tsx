import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find((p) => !student.completed.includes(p));
  const isEligible = !missingPrereq;
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <div className="bg-white p-6 rounded-lg shadow border space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {course.code} — {course.name}
        </h1>
        <Link href="/registration/courses" className="text-sm text-blue-700 hover:underline">
          Back to Courses
        </Link>
      </div>

      <div className="space-y-1 text-sm">
        <p>
          <span className="font-semibold">Course Code:</span> {course.code}
        </p>
        <p>
          <span className="font-semibold">Course Name:</span> {course.name}
        </p>
        <p>
          <span className="font-semibold">Credits:</span> {course.credits}
        </p>
        <p>
          <span className="font-semibold">Prerequisite:</span>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>
          <span className="font-semibold">Seats:</span> {course.enrolled} / {MAX_SEATS} (
          {course.enrolled >= MAX_SEATS ? "FULL" : `${seatsLeft} seats left`})
        </p>
      </div>

      <div className="pt-2">
        {isEligible ? (
          <p className="text-green-700 font-semibold">Eligible</p>
        ) : (
          <p className="text-red-600 font-semibold">
            Not eligible: missing {missingPrereq}
          </p>
        )}
      </div>
    </div>
  );
}
