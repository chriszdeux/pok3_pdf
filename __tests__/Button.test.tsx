import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { Button } from '../src/components/atoms/Button';

describe('Button Component', () => {
  it('renders correctly with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const onClickMock = jest.fn();
    render(<Button onClick={onClickMock}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('shows loading state properly', () => {
    render(<Button isLoading>Loading...</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
