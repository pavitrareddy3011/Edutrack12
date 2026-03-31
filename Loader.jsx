import React from 'react'
import '../styles/Loader.css'

function Loader() {
  return (
    <div className="loader-wrapper">
      <div className="loader-box">
        <img src="/logo.svg" alt="EduTrack Logo" className="loader-logo" />
        <h1 className="loader-title">EduTrack</h1>
        <p className="loader-subtitle">Smart Education Management</p>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  )
}

export default Loader
