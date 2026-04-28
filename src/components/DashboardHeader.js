import React from 'react';
import PropTypes from 'prop-types';
import { useTheme }    from '../context/ThemeContext';
import { useStudents } from '../context/StudentContext';

function DashboardHeader({ title, tagline }) {
  const { theme, toggleTheme } = useTheme();
  const { favCount }           = useStudents();

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <div className="header-right">
        {favCount > 0 && (
          <span className="fav-count">
            ❤️ {favCount} Favorite{favCount > 1 ? 's' : ''}
          </span>
        )}

        <nav className="header-nav">
          <a href="#home"     className="nav-link active">Home</a>
          <a href="#students" className="nav-link">Students</a>
          <a href="#courses"  className="nav-link">Courses</a>
        </nav>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title:   PropTypes.string,
  tagline: PropTypes.string,
};

DashboardHeader.defaultProps = {
  title:   '🎓 Student Dashboard',
  tagline: 'Track academic performance at a glance',
};

export default DashboardHeader;