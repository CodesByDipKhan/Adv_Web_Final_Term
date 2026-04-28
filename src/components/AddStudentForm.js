import React, { useState, useEffect } from 'react';
import { useStudents } from '../context/StudentContext';

// Lab 03: Form with full validation + success notification.
function AddStudentForm() {
  const { addStudent, students } = useStudents();

  const [fields, setFields] = useState({
    name: '', id: '', major: '', gpa: '', courses: '',
  });

  const [errors, setErrors]       = useState({});
  const [showNotif, setShowNotif] = useState(false);

  // Auto-dismiss notification after 3 seconds (Lab 03 Task 4)
  useEffect(() => {
    if (!showNotif) return;
    const timer = setTimeout(() => setShowNotif(false), 3000);
    return () => clearTimeout(timer);
  }, [showNotif]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (!fields.name.trim())
      newErrors.name = 'Full name is required.';

    if (!fields.id.trim())
      newErrors.id = 'Student ID is required.';
    else if (!/^\d+$/.test(fields.id.trim()))
      newErrors.id = 'ID must contain numbers only.';
    else if (students.some((s) => s.id === fields.id.trim()))
      newErrors.id = 'This ID already exists.';

    if (!fields.major.trim())
      newErrors.major = 'Major is required.';

    const gpaNum = parseFloat(fields.gpa);
    if (fields.gpa === '')
      newErrors.gpa = 'GPA is required.';
    else if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4.0)
      newErrors.gpa = 'GPA must be between 0 and 4.0.';

    return newErrors;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const COLORS = ['#4f46e5','#0891b2','#7c3aed','#b45309','#0f766e','#be185d'];
    const courseList = fields.courses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((name, i) => ({ name, color: COLORS[i % COLORS.length] }));

    const newStudent = {
      id:      fields.id.trim(),
      name:    fields.name.trim(),
      avatar:  `https://api.dicebear.com/7.x/thumbs/svg?seed=${fields.name.trim()}`,
      gpa:     parseFloat(fields.gpa),
      major:   fields.major.trim(),
      courses: courseList.length > 0 ? courseList : [{ name: 'General', color: '#6366f1' }],
    };

    addStudent(newStudent);
    setFields({ name: '', id: '', major: '', gpa: '', courses: '' });
    setErrors({});
    setShowNotif(true);
  };

  return (
    <>
      <section className="add-form-section">
        <h2 className="form-title">➕ Add New Student</h2>
        <div className="form-grid">

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" type="text" placeholder="e.g. Rafiq Hasan"
              value={fields.name} onChange={handleChange}
              className={errors.name ? 'error' : ''} />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="id">Student ID</label>
            <input id="id" name="id" type="text" placeholder="e.g. 20241005"
              value={fields.id} onChange={handleChange}
              className={errors.id ? 'error' : ''} />
            {errors.id && <p className="field-error">{errors.id}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="major">Major</label>
            <input id="major" name="major" type="text" placeholder="e.g. Computer Science"
              value={fields.major} onChange={handleChange}
              className={errors.major ? 'error' : ''} />
            {errors.major && <p className="field-error">{errors.major}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="gpa">GPA (0 – 4.0)</label>
            <input id="gpa" name="gpa" type="number" step="0.1" min="0" max="4.0"
              placeholder="e.g. 3.7" value={fields.gpa} onChange={handleChange}
              className={errors.gpa ? 'error' : ''} />
            {errors.gpa && <p className="field-error">{errors.gpa}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="courses">Courses (comma-separated)</label>
            <input id="courses" name="courses" type="text"
              placeholder="e.g. React, Node.js, SQL"
              value={fields.courses} onChange={handleChange} />
          </div>

        </div>
        <button className="submit-btn" onClick={handleSubmit}>
          Add Student
        </button>
      </section>

      {showNotif && (
        <div className="notification">✅ Student added successfully!</div>
      )}
    </>
  );
}

export default AddStudentForm;