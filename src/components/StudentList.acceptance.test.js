import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import StudentList from './StudentList';
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from '../api/student';

// Mock de las funciones del API
jest.mock('../api/student');

describe(' Pruebas de aceptación en StudentList', () => {

  const mockStudents = [
    { id: 1, name: 'Juan', lastName: 'Pérez', email: 'juan@test.com', courseId: '101' },
    { id: 2, name: 'Ana', lastName: 'López', email: 'ana@test.com', courseId: '102' }
  ];

  beforeEach(() => {
    getStudents.mockResolvedValue(mockStudents);
  });

  test(' Muestra lista de estudiantes al cargar', async () => {
    render(<StudentList setView={jest.fn()} />);
    expect(await screen.findByText('Juan')).toBeInTheDocument();
    expect(screen.getByText('Ana')).toBeInTheDocument();
  });

  test(' Permite buscar estudiantes por nombre', async () => {
    render(<StudentList setView={jest.fn()} />);
    await screen.findByText('Juan');

    fireEvent.change(screen.getByPlaceholderText(/buscar estudiante/i), {
      target: { value: 'ana' }
    });

    expect(screen.getByText('Ana')).toBeInTheDocument();
    expect(screen.queryByText('Juan')).not.toBeInTheDocument();
  });

  test(' Agrega un nuevo estudiante', async () => {
    createStudent.mockResolvedValue({ id: 3, name: 'Luis', lastName: 'García', email: 'luis@test.com', courseId: '103' });

    render(<StudentList setView={jest.fn()} />);
    await screen.findByText('Juan');

    fireEvent.click(screen.getByText('Agregar'));
    fireEvent.change(screen.getByPlaceholderText('Nombre'), { target: { value: 'Luis' } });
    fireEvent.change(screen.getByPlaceholderText('Apellido'), { target: { value: 'García' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'luis@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('ID Curso'), { target: { value: '103' } });

    fireEvent.click(screen.getByText(' Guardar'));

    await waitFor(() => expect(createStudent).toHaveBeenCalled());
  });

  test(' Edita un estudiante existente', async () => {
    updateStudent.mockResolvedValue({});
    render(<StudentList setView={jest.fn()} />);
    await screen.findByText('Juan');

    fireEvent.click(screen.getAllByText('✏ Editar')[0]);
    fireEvent.change(screen.getByPlaceholderText('Nombre'), { target: { value: 'Juanito' } });
    fireEvent.click(screen.getByText('💾 Guardar'));

    await waitFor(() =>
      expect(updateStudent).toHaveBeenCalledWith(
        1,
        expect.objectContaining({ name: 'Juanito' })
      )
    );
  });

  test(' Elimina un estudiante', async () => {
    deleteStudent.mockResolvedValue({});
    render(<StudentList setView={jest.fn()} />);
    await screen.findByText('Juan');

    fireEvent.click(screen.getAllByText('🗑 Eliminar')[0]);
    fireEvent.click(screen.getByText('Sí'));

    await waitFor(() => expect(deleteStudent).toHaveBeenCalledWith(1));
  });
});
