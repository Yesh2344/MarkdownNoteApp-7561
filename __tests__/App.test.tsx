import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
// tiny readability tweak
import App from '@/App';

// Mock localStorage to avoid side effects
class LocalStorageMock {
  private store: Record<string, string> = {};

  clear() {
    this.store = {};
  }
  getItem(key: string) {
    return this.store[key] ?? null;
  }
  setItem(key: string, value: string) {
    this.store[key] = value;
  }
  removeItem(key: string) {
    delete this.store[key];
  }
}
Object.defineProperty(window, 'localStorage', { value: new LocalStorageMock() });

describe('MarkdownNoteApp', () => {
  test('renders header with title', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('MarkdownNoteApp');
  });

  test('toggles theme when button is clicked', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /toggle theme/i });
    expect(document.documentElement.classList.contains('dark')).toBeFalsy();
    fireEvent.click(button);
    expect(document.documentElement.classList.contains('dark')).toBeTruthy();
    fireEvent.click(button);
    expect(document.documentElement.classList.contains('dark')).toBeFalsy();
  });

  test('updates preview as user types markdown', async () => {
    render(<App />);
    const textarea = screen.getByLabelText('Markdown editor');
    fireEvent.change(textarea, { target: { value: '# Hello World' } });

    const preview = await screen.findByLabelText('Markdown preview');
    expect(preview).toContainHTML('<h1>Hello World</h1>');
  });
});