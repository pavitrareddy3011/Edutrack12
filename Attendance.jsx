import React, { useState } from 'react'
import '../styles/Table.css'

const students = [
  { id: 1, name: 'Alex Johnson' },
  { id: 2, name: 'Sara Williams' },
  { id: 3, name: 'Mike Brown' },
  { id: 4, name: 'Emily Davis' },
  { id: 5, name: 'Chris Lee' },
]

function Attendance() {
  const [attendance, setAttendance] = useState(
    Object.fromEntries(students.map(s => [s.id, 'Present']))
  )

  const toggle = (id) => {
    setAttendance(prev => ({
      ...prev,
      [id]: prev[id] === 'Present' ? 'Absent' : 'Present',
    }))
  }

  return (
    <div className="page">
      <h2 className="page-title">Attendance</h2>
      <p className="page-sub">Today: {new Date().toDateString()}</p>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>
                  <span className={`badge ${attendance[s.id] === 'Present' ? 'badge-green' : 'badge-red'}`}>
                    {attendance[s.id]}
                  </span>
                </td>
                <td>
                  <button className="btn-toggle" onClick={() => toggle(s.id)}>
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn-primary" style={{ marginTop: '1rem' }}>Save Attendance</button>
    </div>
  )
}

export default Attendance
