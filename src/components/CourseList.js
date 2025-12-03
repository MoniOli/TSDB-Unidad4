import React, { useEffect, useState } from 'react';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../api/course';
import '../css/estilos.css';

const CourseList = ({ setView }) => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newCourse, setNewCourse] = useState({ name: '', teacher: '' });
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ visible: false, id: null });
  const [error, setError] = useState(null); // ⚠️ Nuevo estado para errores

  //  Función para sanitizar texto y evitar inyecciones XSS
  const sanitizeInput = (text) => {
    if (!text) return '';
    return text
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
      setFilteredCourses(data);
      setError(null);
    } catch (err) {
      console.error('Error al cargar cursos:', err);
      setError(' No se pudieron cargar los cursos. Intenta más tarde.');
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // 🔍 Filtro de búsqueda
  useEffect(() => {
    const filtered = courses.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.teacher.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  const openModal = (course = null) => {
    setEditingCourse(course);
    setNewCourse(course ? { ...course } : { name: '', teacher: '' });
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const handleSave = async () => {
    //  Validar campos vacíos
    if (!newCourse.name.trim() || !newCourse.teacher.trim()) {
      alert('⚠️ Todos los campos son obligatorios.');
      return;
    }

    //  Sanitizar entrada
    const safeCourse = {
      name: sanitizeInput(newCourse.name),
      teacher: sanitizeInput(newCourse.teacher),
    };

    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, safeCourse);
      } else {
        await createCourse(safeCourse);
      }
      await fetchCourses();
      closeModal();
    } catch (err) {
      console.error('Error al guardar curso:', err);
      alert(' No se pudo guardar el curso.');
    }
  };

  const handleDeleteClick = (id) => setConfirmDelete({ visible: true, id });
  const handleConfirmDelete = async () => {
    try {
      await deleteCourse(confirmDelete.id);
      await fetchCourses();
    } catch (err) {
      console.error('Error al eliminar curso:', err);
    } finally {
      setConfirmDelete({ visible: false, id: null });
    }
  };
  const handleCancelDelete = () => setConfirmDelete({ visible: false, id: null });

  return (
    <div className="container">
      <h1 style={{ color: '#7b2cbf' }}>📚 Cursos</h1>

      {/*  Mostrar error si ocurre */}
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {/*  Buscador */}
      <div className="buscador">
        <input
          type="text"
          placeholder="Buscar curso o profesor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="acciones">
        <button onClick={() => openModal()}>➕ Agregar Curso</button>
        <button className="volver" onClick={() => setView('home')}>🏠 Volver al inicio</button>
      </div>

      <table>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Profesor</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {filteredCourses.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.teacher}</td>
              <td>
                <button onClick={() => openModal(c)}>✏ Editar</button>
                <button onClick={() => handleDeleteClick(c.id)}>🗑 Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal de agregar/editar */}
      {modalVisible && (
        <div className="modal">
          <div className="modal-content">
            <span id="cerrar" onClick={closeModal}>&times;</span>
            <h2 style={{ color: '#7b2cbf' }}>
              {editingCourse ? 'Editar Curso' : 'Agregar Curso'}
            </h2>
            <input
              placeholder="Nombre del curso"
              value={newCourse.name}
              onChange={e => setNewCourse({ ...newCourse, name: e.target.value })}
            />
            <input
              placeholder="Profesor"
              value={newCourse.teacher}
              onChange={e => setNewCourse({ ...newCourse, teacher: e.target.value })}
            />
            <button onClick={handleSave}>💾 Guardar</button>
          </div>
        </div>
      )}

      {/* Confirmación de eliminación */}
      {confirmDelete.visible && (
        <div className="modal">
          <div className="modal-content">
            <p>¿Seguro que deseas eliminar este curso?</p>
            <button onClick={handleConfirmDelete}> Sí</button>
            <button onClick={handleCancelDelete}> No</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseList;
