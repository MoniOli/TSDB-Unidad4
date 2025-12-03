import React, { useState } from 'react';
import Home from './components/Home';
import CourseList from './components/CourseList';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [view, setView] = useState('home');

  return (
    <div className="App">
      {view === 'home' && <Home setView={setView} />}
      {view === 'courses' && <CourseList setView={setView} />}
      {view === 'students' && <StudentList setView={setView} />}
    </div>
  );
}

export default App;
