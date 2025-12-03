const BASE_URL = 'http://localhost:8090/api/student';

export const getStudents = async () => {
  try {
    const res = await fetch(`${BASE_URL}/all`);
    if (!res.ok) throw new Error('Error al obtener estudiantes');
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getStudentById = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/search/${id}`);
    if (!res.ok) throw new Error('Estudiante no encontrado');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const createStudent = async (student) => {
  try {
    const res = await fetch(`${BASE_URL}/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    if (!res.ok) throw new Error('Error al crear estudiante');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const updateStudent = async (id, student) => {
  try {
    const res = await fetch(`${BASE_URL}/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    if (!res.ok) throw new Error('Error al actualizar estudiante');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const deleteStudent = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/delete/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error al eliminar estudiante');
    return await res.text();
  } catch (error) {
    console.error(error);
    return null;
  }
};
