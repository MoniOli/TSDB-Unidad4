import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import StudentList from './StudentList';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../api/student';

jest.mock('../api/student');

describe('0 Pruebas de integración del componente StudentList', () => {
  const mockStudents = [
    { id: 1, name: 'Juan', lastName: 'Pérez', email: 'juan@test.com', courseId: 'A1' },
    { id: 2, name: 'Mónica', lastName: 'López', email: 'monica@test.com', courseId: 'B2' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    getStudents.mockResolvedValue(mockStudents);
  });

  //  Simula todo el flujo: cargar, agregar y eliminar
  test('flujo completo: carga, agrega y elimina un estudiante', async () => {
    const mockSetView = jest.fn();
    await act(async () => {
      render(<StudentList setView={mockSetView} />);
    });

    // 1️ Se cargan los estudiantes iniciales
    await waitFor(() => {
      expect(screen.getByText('Juan')).toBeInTheDocument();
      expect(screen.getByText('Mónica')).toBeInTheDocument();
    });

    // 2️ Se hace clic en ➕ Agregar
    fireEvent.click(screen.getByText(/Agregar/i));
    await waitFor(() => {
      expect(screen.getByText(/Agregar Estudiante/i)).toBeInTheDocument();
    });

    // 3️ Se llenan los campos del formulario
    fireEvent.change(screen.getByPlaceholderText('Nombre'), { target: { value: 'Carlos' } });
    fireEvent.change(screen.getByPlaceholderText('Apellido'), { target: { value: 'García' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'carlos@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('ID Curso'), { target: { value: 'C3' } });

    // Simulamos respuesta al crear estudiante
    createStudent.mockResolvedValue({ id: 3, name: 'Carlos', lastName: 'García', email: 'carlos@test.com', courseId: 'C3' });
    getStudents.mockResolvedValue([...mockStudents, { id: 3, name: 'Carlos', lastName: 'García', email: 'carlos@test.com', courseId: 'C3' }]);

    // 4️ Guardar nuevo estudiante
    await act(async () => {
      fireEvent.click(screen.getByText(' Guardar'));
    });

    // 5️ Verifica que se actualiza la lista
    await waitFor(() => {
      expect(screen.getByText('Carlos')).toBeInTheDocument();
    });

    // 6️ Eliminar estudiante
    fireEvent.click(screen.getAllByText('🗑 Eliminar')[0]); // clic en eliminar del primer estudiante
    await waitFor(() => {
      expect(screen.getByText(/¿Seguro que deseas eliminar/)).toBeInTheDocument();
    });

    // Confirmamos eliminación
    deleteStudent.mockResolvedValue({});
    getStudents.mockResolvedValue([{ id: 2, name: 'Mónica', lastName: 'López', email: 'monica@test.com', courseId: 'B2' }]);

    await act(async () => {
      fireEvent.click(screen.getByText('Sí'));
    });

    // 7️ Verifica que el estudiante se haya eliminado
    await waitFor(() => {
      expect(screen.queryByText('Juan')).not.toBeInTheDocument();
    });
  });
});
