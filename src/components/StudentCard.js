import React from 'react';
import PropTypes from 'prop-types';
import CourseTag  from './CourseTag';
import StatBadge  from './StatBadge';
import { useStudents } from '../context/StudentContext';

function StudentCard({ id, name, avatar, gpa, major, courses }) {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFav = !!favorites[id];

  const gpaColor =
    gpa >= 3.5 ? 'var(--color-success)' :
    gpa >= 3.0 ? 'var(--color-warning)' :
                 'var(--color-danger)';

  return (
    <div className="student-card">
      {/* Lab 03: Remove button */}
      <button className="remove-btn" onClick={() => removeStudent(id)}>
        ✕ Remove
      </button>

      {/* Lab 02: Favorite toggle */}
      <button className="fav-btn" onClick={() => toggleFavorite(id)}>
        {isFav ? '❤️' : '🤍'}
      </button>

      <div className="card-avatar-wrap">
        <img src={avatar} alt={name} className="card-avatar" />
      </div>

      <h2 className="card-name">{name}</h2>
      <p className="card-id">ID: {id}</p>
      <p className="card-major">{major}</p>

      {/* StatBadge reused inside card */}
      <div className="card-stats">
        <StatBadge label="GPA"     value={gpa} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div className="gpa-bar-track">
        <div
          className="gpa-bar-fill"
          style={{ width: `${(gpa / 4) * 100}%`, backgroundColor: gpaColor }}
        />
      </div>

      <div className="course-tags">
        {courses.map((course) => (
          <CourseTag key={course.name} courseName={course.name} color={course.color} />
        ))}
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  id:      PropTypes.string.isRequired,
  name:    PropTypes.string.isRequired,
  avatar:  PropTypes.string.isRequired,
  gpa:     PropTypes.number.isRequired,
  major:   PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name:  PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default StudentCard;