import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
// import Home from './Home';
import React, { Suspense } from 'react';
// import SearchResults from './SearchResults';


const Home = React.lazy(()=> import("./Home"))

const About = () => <h2>About Page</h2>
function App() {
  return (
    <BrowserRouter>
    <nav>
      <Link to="/home">Home</Link>  &nbsp; &nbsp;
      <Link to="/about">About Page</Link>
    </nav>
    <Suspense fallback={<p>loading...</p>}>
    <Routes>
      <Route path='/home' element={<Home/>} />
      <Route path='/about' element={<About/>} />
    </Routes>
    </Suspense>
    </BrowserRouter>
  )
}

export default App
