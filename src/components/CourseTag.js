import React from 'react';
import PropTypes from 'prop-types';

// Colored pill badge showing a course name.
function CourseTag({ courseName, color }) {
  return (
    <span
      className="course-tag"
      style={{
        backgroundColor: color + '22',  // '22' = hex alpha (light tint)
        color:           color,
        borderColor:     color + '55',
      }}
    >
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color:      PropTypes.string.isRequired,
};

export default CourseTag;