import type { Course } from "../data";

interface RegisteredListProps {
  registeredCourses: Course[];
  totalCredits: number;
  maxCredits: number;
  onDrop: (courseCode: string) => void;
}

export default function RegisteredList({
  registeredCourses,
  totalCredits,
  maxCredits,
  onDrop,
}: RegisteredListProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Registered Courses</h2>
        <p className="font-semibold text-sm">
          Total credits: {totalCredits} / {maxCredits}
        </p>
      </div>

      {registeredCourses.length === 0 ? (
        <p className="text-sm text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="divide-y">
          {registeredCourses.map((course) => (
            <li key={course.code} className="py-2.5 flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold">{course.code}</span> — {course.name} (
                {course.credits} cr)
              </div>
              <button
                type="button"
                onClick={() => onDrop(course.code)}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1 rounded cursor-pointer"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
