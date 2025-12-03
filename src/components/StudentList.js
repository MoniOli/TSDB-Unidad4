import React, { useEffect, useState } from 'react';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../api/student';
import '../css/estilos.css';

const StudentList = ({ setView }) => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newStudent, setNewStudent] = useState({ name: '', lastName: '', email: '', courseId: '' });
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ visible: false, id: null });

  const fetchStudents = async () => {
    const data = await getStudents();
    setStudents(data);
    setFilteredStudents(data);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSearch = (value) => {
    setSearchTerm(value);
    setFilteredStudents(
      students.filter(s =>
        `${s.name} ${s.lastName}`.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const openModal = (student = null) => {
    setEditingStudent(student);
    setNewStudent(student ? { ...student } : { name: '', lastName: '', email: '', courseId: '' });
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const handleSave = async () => {
    if (editingStudent) await updateStudent(editingStudent.id, newStudent);
    else await createStudent(newStudent);
    fetchStudents();
    closeModal();
  };

  const handleDeleteClick = (id) => setConfirmDelete({ visible: true, id });
  const handleConfirmDelete = async () => {
    await deleteStudent(confirmDelete.id);
    fetchStudents();
    setConfirmDelete({ visible: false, id: null });
  };

  return (
    <div className="container">
      <h1>👩‍🎓 Estudiantes</h1>

      <div className="acciones">
        <input
          type="text"
          placeholder="🔍 Buscar estudiante..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <button onClick={() => openModal()}>➕ Agregar</button>
        <button className="volver" onClick={() => setView('home')}>🏠 Inicio</button>
      </div>

      <table>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Apellido</th><th>Email</th><th>ID Curso</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {filteredStudents.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.lastName}</td>
              <td>{s.email}</td>
              <td>{s.courseId}</td>
              <td>
                <button onClick={() => openModal(s)}>✏ Editar</button>
                <button onClick={() => handleDeleteClick(s.id)}>🗑 Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalVisible && (
        <div className="modal">
          <div className="modal-content">
            <span id="cerrar" onClick={closeModal}>&times;</span>
            <h2>{editingStudent ? 'Editar Estudiante' : 'Agregar Estudiante'}</h2>
            <input placeholder="Nombre" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
            <input placeholder="Apellido" value={newStudent.lastName} onChange={e => setNewStudent({ ...newStudent, lastName: e.target.value })} />
            <input placeholder="Email" value={newStudent.email} onChange={e => setNewStudent({ ...newStudent, email: e.target.value })} />
            <input placeholder="ID Curso" value={newStudent.courseId} onChange={e => setNewStudent({ ...newStudent, courseId: e.target.value })} />
            <button className="guardar" onClick={handleSave}>💾 Guardar</button>
          </div>
        </div>
      )}

      {confirmDelete.visible && (
        <div className="modal">
          <div className="modal-content">
            <p>¿Seguro que deseas eliminar este estudiante?</p>
            <button onClick={handleConfirmDelete}>Sí</button>
            <button onClick={() => setConfirmDelete({ visible: false, id: null })}>No</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
