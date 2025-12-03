import React from 'react';
import '../css/estilos.css';

const Home = ({ setView }) => (
  <div className="NEST">
    <h1>Bienvenidos al Microservicio de Nest</h1>
    <p>Estás utilizando <strong>Nest</strong> para consumir microservicios de cursos y estudiantes.</p>
    <div className="botones">
      <button onClick={() => setView('students')}>👩‍🎓 Estudiantes</button>
      <button onClick={() => setView('courses')}>📚 Cursos</button>
    </div>
  </div>
);

export default Home;
