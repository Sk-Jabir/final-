import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow border">
      <h1 className="text-2xl font-bold mb-4">Offered Courses</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">Code</th>
              <th className="p-3">Course Name</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Prerequisite</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => {
              const seatsLeft = MAX_SEATS - course.enrolled;
              const isFull = course.enrolled >= MAX_SEATS;
              const slug = course.code.replace(" ", "-");

              return (
                <tr key={course.code} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-semibold">
                    <Link
                      href={`/registration/courses/${slug}`}
                      className="text-blue-700 hover:underline"
                    >
                      {course.code}
                    </Link>
                  </td>
                  <td className="p-3">{course.name}</td>
                  <td className="p-3">{course.credits}</td>
                  <td className="p-3">
                    {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
                  </td>
                  <td className="p-3">
                    {course.enrolled} / {MAX_SEATS}
                  </td>
                  <td className="p-3 font-semibold">
                    {isFull ? (
                      <span className="text-red-600">FULL</span>
                    ) : (
                      <span className="text-green-700">{seatsLeft} seats left</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
