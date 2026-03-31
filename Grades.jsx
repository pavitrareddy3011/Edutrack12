import React from 'react'
import '../styles/Table.css'

const grades = [
  { id: 1, name: 'Alex Johnson', course: 'Math 101', score: 88, grade: 'B+' },
  { id: 2, name: 'Sara Williams', course: 'Science 202', score: 95, grade: 'A' },
  { id: 3, name: 'Mike Brown', course: 'History 301', score: 72, grade: 'C+' },
  { id: 4, name: 'Emily Davis', course: 'Web Dev Basics', score: 91, grade: 'A-' },
  { id: 5, name: 'Chris Lee', course: 'Math 101', score: 80, grade: 'B' },
]

function Grades() {
  return (
    <div className="page">
      <h2 className="page-title">Grades</h2>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Course</th>
              <th>Score</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {grades.map(g => (
              <tr key={g.id}>
                <td>{g.id}</td>
                <td>{g.name}</td>
                <td>{g.course}</td>
                <td>{g.score}</td>
                <td>
                  <span className={`badge ${g.score >= 90 ? 'badge-green' : g.score >= 75 ? 'badge-yellow' : 'badge-red'}`}>
                    {g.grade}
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

export default Grades
