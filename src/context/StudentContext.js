import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';
import PropTypes from 'prop-types';

// Initial student data — 4 students for Lab 01
const INITIAL_STUDENTS = [
  {
    id: 'S1001',
    name: 'Aryan Hossain',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Aryan',
    gpa: 3.9,
    major: 'Computer Science',
    courses: [
      { name: 'Algorithms', color: '#4f46e5' },
      { name: 'OS',         color: '#0891b2' },
      { name: 'ML',         color: '#7c3aed' },
    ],
  },
  {
    id: 'S1002',
    name: 'Nadia Rahman',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Nadia',
    gpa: 3.7,
    major: 'EEE',
    courses: [
      { name: 'Circuits', color: '#b45309' },
      { name: 'Signals',  color: '#0f766e' },
    ],
  },
  {
    id: 'S1003',
    name: 'Tanvir Islam',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Tanvir',
    gpa: 3.5,
    major: 'Software Engineering',
    courses: [
      { name: 'React',     color: '#0369a1' },
      { name: 'DevOps',    color: '#15803d' },
      { name: 'Databases', color: '#9333ea' },
    ],
  },
  {
    id: 'S1004',
    name: 'Mitu Akter',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Mitu',
    gpa: 3.8,
    major: 'BBA',
    courses: [
      { name: 'Marketing', color: '#be185d' },
      { name: 'Finance',   color: '#b45309' },
    ],
  },
];

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  // Load from localStorage if saved, else use initial data (Lab 03 Task 5)
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('students');
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [sortPref, setSortPref]       = useState('default');
  const [favorites, setFavorites]     = useState({});

  // Persist to localStorage whenever students list changes (Lab 03 Task 5)
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  // Add a new student (Lab 03 Task 4)
  const addStudent = (student) => {
    setStudents((prev) => [student, ...prev]);
  };

  // Remove a student (Lab 03 Task 5)
  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // Toggle favorite on/off (Lab 02 Task 3)
  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Derived list: filtered + sorted (updates automatically when deps change)
  const filteredStudents = students
    .filter((s) => {
      const q = searchQuery.toLowerCase();
      return s.name.toLowerCase().includes(q) ||
             s.major.toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sortPref === 'name') return a.name.localeCompare(b.name);
      if (sortPref === 'gpa')  return b.gpa - a.gpa;
      return 0;
    });

  const favCount = Object.values(favorites).filter(Boolean).length;

  return (
    <StudentContext.Provider
      value={{
        students,
        filteredStudents,
        searchQuery,
        setSearchQuery,
        sortPref,
        setSortPref,
        favorites,
        toggleFavorite,
        favCount,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudents() {
  return useContext(StudentContext);
}

export default StudentContext;