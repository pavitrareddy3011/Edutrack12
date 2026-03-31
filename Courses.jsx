import React from 'react'
import '../styles/Table.css'

const courses = [
  { id: 1, name: 'Math 101', teacher: 'Mr. Smith', students: 32, duration: '6 months' },
  { id: 2, name: 'Science 202', teacher: 'Ms. Carter', students: 28, duration: '6 months' },
  { id: 3, name: 'History 301', teacher: 'Mr. Patel', students: 25, duration: '4 months' },
  { id: 4, name: 'Web Dev Basics', teacher: 'Ms. Lee', students: 20, duration: '3 months' },
  { id: 5, name: 'English Lit', teacher: 'Mrs. Adams', students: 30, duration: '6 months' },
]

function Courses() {
  return (
    <div className="page">
      <h2 className="page-title">Courses</h2>
      <div className="table-toolbar">
        <input className="search-input" placeholder="Search courses..." />
        <button className="btn-primary">+ Add Course</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Course Name</th>
              <th>Teacher</th>
              <th>Students</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.teacher}</td>
                <td>{c.students}</td>
                <td>{c.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Courses
