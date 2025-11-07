import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from '@/pages/Dashboard';

/**
 * Testes Unitários - Dashboard Component
 * 
 * Para executar os testes:
 * npm install -D vitest @testing-library/react @testing-library/jest-dom
 * npm run test
 */

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Dashboard Component', () => {
  const renderDashboard = () => {
    return render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
  };

  it('should render dashboard component without crashing', () => {
    const { container } = renderDashboard();
    expect(container).toBeTruthy();
    expect(container.querySelector('h1')).toBeTruthy();
  });

  it('should display main elements', () => {
    const { container } = renderDashboard();
    const mainTitle = container.querySelector('h1');
    expect(mainTitle?.textContent).toBe('MainStreet');
  });

  it('should render stats cards', () => {
    const { container } = renderDashboard();
    const cards = container.querySelectorAll('[class*="card"]');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('should have navigation elements', () => {
    const { container } = renderDashboard();
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThan(0);
  });
});
