"use client";

import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

interface StatusMessage {
  type: "success" | "error";
  text: string;
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<StatusMessage | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(courseCode: string) {
    const targetCourse = courses.find((c) => c.code === courseCode);
    if (!targetCourse) return;

    // Rule 1: No duplicate
    const alreadyRegistered = registered.some((c) => c.code === targetCourse.code);
    if (alreadyRegistered) {
      setMessage({
        type: "error",
        text: `You have already taken ${targetCourse.code}.`,
      });
      return;
    }

    // Rule 2: Prerequisite
    const missingPrereq = targetCourse.prereq.find((p) => !student.completed.includes(p));
    if (missingPrereq) {
      setMessage({
        type: "error",
        text: `Cannot take ${targetCourse.code}. Prerequisite not completed: ${missingPrereq}.`,
      });
      return;
    }

    // Rule 3: Seat limit
    if (targetCourse.enrolled >= MAX_SEATS) {
      setMessage({
        type: "error",
        text: `${targetCourse.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
      });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + targetCourse.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${targetCourse.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    // All rules passed -> immutable updates
    setRegistered((prev) => [...prev, targetCourse]);
    setCourses((prev) =>
      prev.map((c) => (c.code === targetCourse.code ? { ...c, enrolled: c.enrolled + 1 } : c))
    );
    setMessage({
      type: "success",
      text: `${targetCourse.code} registered successfully.`,
    });
  }

  function handleDrop(courseCode: string) {
    const courseToDrop = registered.find((c) => c.code === courseCode);
    if (!courseToDrop) return;

    setRegistered((prev) => prev.filter((c) => c.code !== courseCode));
    setCourses((prev) =>
      prev.map((c) =>
        c.code === courseCode
          ? { ...c, enrolled: Math.max(0, c.enrolled - 1) }
          : c
      )
    );
    setMessage({
      type: "success",
      text: `${courseCode} dropped successfully.`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow border">
        <h1 className="text-2xl font-bold mb-2">Course Registration</h1>
        <div className="text-sm space-y-1">
          <p>
            <span className="font-semibold">Student:</span> {student.name} ({student.id})
          </p>
          <p>
            <span className="font-semibold">Completed Courses:</span>{" "}
            {student.completed.length > 0 ? student.completed.join(", ") : "None"}
          </p>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded border font-semibold text-sm ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border-green-300"
              : "bg-red-50 text-red-700 border-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      <RegisteredList
        registeredCourses={registered}
        totalCredits={totalCredits}
        maxCredits={MAX_CREDITS}
        onDrop={handleDrop}
      />

      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-bold mb-4">Offered Courses</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-3">Code</th>
                <th className="p-3">Name</th>
                <th className="p-3">Credits</th>
                <th className="p-3">Prerequisite</th>
                <th className="p-3">Seats</th>
                <th className="p-3">Availability</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <CourseRow
                  key={course.code}
                  course={course}
                  maxSeats={MAX_SEATS}
                  onTake={handleTake}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
