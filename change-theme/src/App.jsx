import { useState } from 'react'
import './App.css'
import Navbar from './NavBar'

function App() {

  return (
    <>
      <Navbar />  {/* Can access theme via context */}
      
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <h2>Welcome to the Themed App!</h2>
        <p>This is your main page content.</p>
      </div>
    </>
  )
}

export default App
