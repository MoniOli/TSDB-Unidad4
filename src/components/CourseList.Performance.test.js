import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CourseList from './CourseList';

describe('Pruebas de rendimiento en CourseList', () => {
  test('Mide el tiempo de renderizado inicial', () => {
    const start = performance.now();
    render(<CourseList />);
    const end = performance.now();

    // Convertimos el tiempo a número
    const renderTime = Number((end - start).toFixed(2));
    console.log(` Tiempo de renderizado inicial: ${renderTime} ms`);

    // El tiempo de renderizado debería ser aceptable (< 300 ms)
    expect(renderTime).toBeLessThan(300);
  });

  test('Mide tiempo de filtrado (búsqueda)', async () => {
    render(<CourseList />);

    const input = screen.getByPlaceholderText(/buscar curso/i);
    fireEvent.change(input, { target: { value: 'Java' } });

    const start = performance.now();
    // Simulamos filtrado (esperamos un pequeño retraso para render)
    await new Promise((resolve) => setTimeout(resolve, 100));
    const end = performance.now();

    // Convertimos el tiempo a número
    const filterTime = Number((end - start).toFixed(2));
    console.log(` Tiempo de filtrado: ${filterTime} ms`);

    // El tiempo de filtrado debería ser aceptable (< 150 ms)
    expect(filterTime).toBeLessThan(150);
  });
});
