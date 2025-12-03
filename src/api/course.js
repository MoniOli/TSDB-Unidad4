const BASE_URL = 'http://localhost:9090/api/course';

export const getCourses = async () => {
  try {
    const res = await fetch(`${BASE_URL}`);
    if (!res.ok) throw new Error('Error al obtener cursos');
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getCourseById = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Curso no encontrado');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const createCourse = async (course) => {
  try {
    const res = await fetch(`${BASE_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(course)
    });
    if (!res.ok) throw new Error('Error al crear curso');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const updateCourse = async (id, course) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(course)
    });
    if (!res.ok) throw new Error('Error al actualizar curso');
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const deleteCourse = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error al eliminar curso');
    return await res.text();
  } catch (error) {
    console.error(error);
    return null;
  }
};
