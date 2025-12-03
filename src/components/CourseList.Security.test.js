import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CourseList from '../components/CourseList';
import * as courseApi from '../api/course';

describe(' Pruebas de Seguridad en CourseList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  //  1️ Evita inyección de código
  test('Evita inyección de código HTML o JS en campos de texto', async () => {
    jest.spyOn(courseApi, 'getCourses').mockResolvedValue([]);
    jest.spyOn(courseApi, 'createCourse').mockResolvedValue({});

    render(<CourseList />);
    await waitFor(() => expect(courseApi.getCourses).toHaveBeenCalled());

    fireEvent.click(screen.getByText(/Agregar Curso/i));
    const nameInput = screen.getByPlaceholderText(/Nombre del curso/i);
    const teacherInput = screen.getAllByPlaceholderText(/Profesor/i)[1];
    const saveButton = screen.getByText(/Guardar/i);

    fireEvent.change(nameInput, { target: { value: '<script>alert(1)</script>' } });
    fireEvent.change(teacherInput, { target: { value: '<img src=x onerror=alert(1)>' } });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(courseApi.createCourse).toHaveBeenCalledWith({
        name: '&lt;script&gt;alert(1)&lt;/script&gt;',
        teacher: '&lt;img src=x onerror=alert(1)&gt;',
      });
    });
  });

  //  No permite guardar cursos con campos vacíos
  test('No permite guardar cursos con campos vacíos', async () => {
    jest.spyOn(courseApi, 'getCourses').mockResolvedValue([]);
    jest.spyOn(courseApi, 'createCourse').mockResolvedValue({});

    render(<CourseList />);
    await waitFor(() => expect(courseApi.getCourses).toHaveBeenCalled());

    fireEvent.click(screen.getByText(/Agregar Curso/i));
    const saveButton = screen.getByText(/Guardar/i);
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(courseApi.createCourse).not.toHaveBeenCalled();
    });
  });

  //  Maneja errores del servidor sin romper la app
  test('Maneja errores inesperados del servidor sin romper la app', async () => {
    jest.spyOn(courseApi, 'getCourses').mockRejectedValue(new Error('Falla del servidor'));
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(<CourseList />);
    await waitFor(() => {
      expect(consoleError).toHaveBeenCalled();
    });
  });
});
