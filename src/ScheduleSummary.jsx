import React from "react";

const ScheduleSummary = ({ selectedCourses, onRemoveCourse }) => {
  const total = selectedCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );

  return (
    <div>
      <div>
        {selectedCourses.length === 0 ? (
          <p>No courses selected yet.</p>
        ) : (
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <div>
                  <h4>{course.code}</h4>
                  <p>{course.title}</p>
                  <p>{course.credits}</p>
                </div>
                <div>
                  <button onClick={() => onRemoveCourse(course.id)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <span>Total Credits:</span>
        <strong>{total}</strong>
      </div>
    </div>
  );
};

export default ScheduleSummary;
