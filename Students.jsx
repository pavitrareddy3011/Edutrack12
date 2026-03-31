import React, { useState } from 'react'
import '../styles/Table.css'

const initialStudents = [
  { id: 1, name: 'Alex Johnson', grade: '10th', course: 'Math 101', status: 'Active' },
  { id: 2, name: 'Sara Williams', grade: '11th', course: 'Science 202', status: 'Active' },
  { id: 3, name: 'Mike Brown', grade: '9th', course: 'History 301', status: 'Inactive' },
  { id: 4, name: 'Emily Davis', grade: '12th', course: 'Web Dev Basics', status: 'Active' },
  { id: 5, name: 'Chris Lee', grade: '10th', course: 'Math 101', status: 'Active' },
]

function Students() {
  const [search, setSearch] = useState('')
  const filtered = initialStudents.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <h2 className="page-title">Students</h2>
      <div className="table-toolbar">
        <input
          className="search-input"
          placeholder="Search students..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="btn-primary">+ Add Student</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Grade</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.grade}</td>
                <td>{s.course}</td>
                <td>
                  <span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-red'}`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Students
