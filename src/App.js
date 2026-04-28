import React, { useState, useEffect } from 'react';

import DashboardHeader from './components/DashboardHeader';
import StudentCard     from './components/StudentCard';
import StatBadge       from './components/StatBadge';
import SearchBar       from './components/SearchBar';
import SortControls    from './components/SortControls';
import AddStudentForm  from './components/AddStudentForm';

import { useStudents } from './context/StudentContext';
import './App.css';

function App() {
  // Lab 02 Task 1: loading state for simulated API fetch
  const [loading, setLoading] = useState(true);

  const { filteredStudents, students, searchQuery } = useStudents();

  // Lab 02 Task 1: Simulate API fetch — shows spinner for 1.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Lab 02 Task 4: Update browser tab title whenever filtered list changes
  useEffect(() => {
    if (!loading) {
      document.title = `Dashboard — ${filteredStudents.length} Student${filteredStudents.length !== 1 ? 's' : ''}`;
    }
  }, [filteredStudents, loading]);

  const avgGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '0.00';

  return (
    <div className="app">
      {/* Lab 01 Task 4 */}
      <DashboardHeader />

      {/* Lab 01 Task 3 — StatBadge reused here AND inside StudentCard */}
      <section className="stats-row">
        <StatBadge label="Total Students" value={students.length}        />
        <StatBadge label="Average GPA"    value={avgGpa}                 />
        <StatBadge label="Showing"        value={filteredStudents.length} />
        <StatBadge label="Departments"    value={4}                      />
      </section>

      {/* Lab 03 Task 3 & 4 */}
      <AddStudentForm />

      {/* Lab 02 Task 2 & 5 */}
      <div className="controls-row">
        <SearchBar />
        <SortControls />
      </div>

      {/* Lab 02 Task 1: Loading spinner */}
      {loading ? (
        <div className="loading-wrap">
          <div className="spinner" />
          <p>Loading students...</p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <p className="no-results">
          No students found for "{searchQuery}" — try a different search.
        </p>
      ) : (
        <main className="cards-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))}
        </main>
      )}
    </div>
  );
}

export default App;