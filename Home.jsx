import React from 'react'
import '../styles/Home.css'

const stats = [
  { label: 'Total Students', value: '1,240', icon: '🎓' },
  { label: 'Active Courses', value: '38', icon: '📚' },
  { label: 'Attendance Rate', value: '92%', icon: '✅' },
  { label: 'Avg Grade', value: 'B+', icon: '📊' },
]

function Home() {
  return (
    <div className="page home-page">
      <h2 className="page-title">Dashboard</h2>
      <p className="page-sub">Welcome back! Here's your overview.</p>

      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-icon">{s.icon}</span>
            <div>
              <h3 className="stat-value">{s.value}</h3>
              <p className="stat-label">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-section">
        <h3>Recent Activity</h3>
        <ul className="activity-list">
          <li>📝 New student <strong>Alex Johnson</strong> enrolled in Math 101</li>
          <li>📋 Attendance marked for <strong>Science 202</strong></li>
          <li>🏆 Grade report published for <strong>History 301</strong></li>
          <li>📢 New course <strong>Web Dev Basics</strong> added</li>
        </ul>
      </div>
    </div>
  )
}

export default Home
