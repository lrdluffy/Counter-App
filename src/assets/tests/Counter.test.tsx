import { render, screen, fireEvent } from '@testing-library/react';
import Counter from '../components/Counter';

test('increments, decrements and resets', () => {
    render(<Counter initialValue={5} step={2} />);
    expect(screen.getByText('5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByText('7')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /decrement/i }));
    expect(screen.getByText('5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByText('5')).toBeInTheDocument();
});
