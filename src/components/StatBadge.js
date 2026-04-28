import React from 'react';
import PropTypes from 'prop-types';

// Reusable label-value display. Used in the top stats row AND inside StudentCard.
function StatBadge({ label, value }) {
  return (
    <div className="stat-badge">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default StatBadge;