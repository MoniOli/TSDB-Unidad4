import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import StudentList from './StudentList';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../api/student';

//  Simulamos las funciones de la API
jest.mock('../api/student');

describe('Componente StudentList', () => {
  const mockStudents = [
    { id: 1, name: 'Juan', lastName: 'Pérez', email: 'juan@test.com', courseId: 'A1' },
    { id: 2, name: 'Mónica', lastName: 'López', email: 'monica@test.com', courseId: 'B2' },
  ];

  beforeEach(() => {
    // Antes de cada prueba simulamos que la API devuelve estos datos
    getStudents.mockResolvedValue(mockStudents);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  //  1. Prueba: mostrar estudiantes correctamente
  test('muestra la lista de estudiantes correctamente', async () => {
    await act(async () => {
      render(<StudentList setView={jest.fn()} />);
    });

    expect(screen.getByText(/Estudiantes/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Juan')).toBeInTheDocument();
      expect(screen.getByText('Mónica')).toBeInTheDocument();
    });
  });

  //  2. Prueba: filtrar estudiantes por nombre
  test('filtra estudiantes según el término de búsqueda', async () => {
    await act(async () => {
      render(<StudentList setView={jest.fn()} />);
    });

    await waitFor(() => {
      expect(screen.getByText('Juan')).toBeInTheDocument();
    });

    //  Buscar "Juan"
    fireEvent.change(screen.getByPlaceholderText(/Buscar estudiante/i), {
      target: { value: 'Juan' },
    });

    await waitFor(() => {
      expect(screen.queryByText('Mónica')).not.toBeInTheDocument();
      expect(screen.getByText('Juan')).toBeInTheDocument();
    });
  });

  //  3. Prueba: abrir modal de agregar estudiante
  test('abre el modal al hacer clic en ➕ Agregar', async () => {
    await act(async () => {
      render(<StudentList setView={jest.fn()} />);
    });

    const botonAgregar = screen.getByText(/Agregar/i);
    fireEvent.click(botonAgregar);

    await waitFor(() => {
      expect(screen.getByText(/Agregar Estudiante/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Nombre')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Apellido')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('ID Curso')).toBeInTheDocument();
    });
  });
});
