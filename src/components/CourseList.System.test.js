import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CourseList from '../components/CourseList';

//  Simulamos las funciones del backend
jest.mock('../api/course', () => ({
  getCourses: jest.fn(),
  createCourse: jest.fn(),
  updateCourse: jest.fn(),
  deleteCourse: jest.fn(),
}));

import { getCourses, createCourse, updateCourse, deleteCourse } from '../api/course';

describe(' Pruebas de Sistema - CourseList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('Carga inicial de cursos y muestra la tabla', async () => {
    getCourses.mockResolvedValue([
      { id: 1, name: 'Matemáticas', teacher: 'Juan Pérez' },
      { id: 2, name: 'Ciencias', teacher: 'María Gómez' },
    ]);

    render(<CourseList setView={jest.fn()} />);

    expect(await screen.findByText(' Cursos')).toBeInTheDocument();
    expect(await screen.findByText('Matemáticas')).toBeInTheDocument();
    expect(await screen.findByText('Ciencias')).toBeInTheDocument();
  });

  test(' Agregar un nuevo curso', async () => {
    getCourses.mockResolvedValue([]);
    createCourse.mockResolvedValue({ id: 1, name: 'Historia', teacher: 'Carlos Ruiz' });

    render(<CourseList setView={jest.fn()} />);

    fireEvent.click(screen.getByText(' Agregar Curso'));

    fireEvent.change(screen.getByPlaceholderText('Nombre del curso'), { target: { value: 'Historia' } });
    fireEvent.change(screen.getByPlaceholderText('Profesor'), { target: { value: 'Carlos Ruiz' } });

    fireEvent.click(screen.getByText(' Guardar'));

    await waitFor(() => {
      expect(createCourse).toHaveBeenCalledWith({ name: 'Historia', teacher: 'Carlos Ruiz' });
    });
  });

  test('✏ Editar un curso existente', async () => {
  getCourses.mockResolvedValue([{ id: 1, name: 'Inglés', teacher: 'Laura Díaz' }]);
  updateCourse.mockResolvedValue({});

  render(<CourseList setView={jest.fn()} />);

  const editButton = await screen.findByText('✏ Editar');
  fireEvent.click(editButton);

  const nameInput = screen.getByPlaceholderText('Nombre del curso');
  fireEvent.change(nameInput, { target: { value: 'Inglés Avanzado' } });

  fireEvent.click(screen.getByText(' Guardar'));

  await waitFor(() => {
    expect(updateCourse).toHaveBeenCalledWith(
  1,
  { id: 1, name: 'Inglés Avanzado', teacher: 'Laura Díaz' }
);

  });
});


  test('🗑 Eliminar un curso con confirmación', async () => {
    getCourses.mockResolvedValue([{ id: 1, name: 'Geografía', teacher: 'Pedro Torres' }]);
    deleteCourse.mockResolvedValue({});

    render(<CourseList setView={jest.fn()} />);

    const deleteButton = await screen.findByText('🗑 Eliminar');
    fireEvent.click(deleteButton);

    const confirmButton = await screen.findByText(' Sí');
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(deleteCourse).toHaveBeenCalledWith(1);
    });
  });
});
