import type { Course } from "../data";

interface CourseRowProps {
  course: Course;
  maxSeats: number;
  onTake: (courseCode: string) => void;
}

export default function CourseRow({ course, maxSeats, onTake }: CourseRowProps) {
  const seatsLeft = maxSeats - course.enrolled;
  const isFull = course.enrolled >= maxSeats;

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-3 font-semibold">{course.code}</td>
      <td className="p-3">{course.name}</td>
      <td className="p-3">{course.credits}</td>
      <td className="p-3">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td className="p-3">
        {course.enrolled} / {maxSeats}
      </td>
      <td className="p-3 font-semibold">
        {isFull ? (
          <span className="text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">{seatsLeft} seats left</span>
        )}
      </td>
      <td className="p-3">
        <button
          type="button"
          onClick={() => onTake(course.code)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded cursor-pointer"
        >
          Take
        </button>
      </td>
    </tr>
  );
}
