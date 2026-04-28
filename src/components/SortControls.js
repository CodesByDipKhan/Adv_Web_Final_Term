import React from 'react';
import { useStudents } from '../context/StudentContext';

// Lab 02: Sort buttons. Reads/writes sortPref from context.
function SortControls() {
  const { sortPref, setSortPref } = useStudents();

  const options = [
    { label: 'Default',  value: 'default' },
    { label: 'Name A–Z', value: 'name'    },
    { label: 'GPA ↓',    value: 'gpa'     },
  ];

  return (
    <div className="sort-controls">
      {options.map((opt) => (
        <button
          key={opt.value}
          className={`sort-btn ${sortPref === opt.value ? 'active' : ''}`}
          onClick={() => setSortPref(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;