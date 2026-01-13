import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card';

describe('Card component', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies default styling', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('rounded-md');
    expect(card).toHaveClass('bg-white');
    expect(card).toHaveClass('shadow-subtle');
  });

  it('accepts custom className', () => {
    render(<Card className="custom-card">Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('custom-card');
  });

  it('merges custom classes with default classes', () => {
    render(<Card className="p-4">Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('p-4');
    expect(card).toHaveClass('bg-white');
  });

  it('renders outlined variant', () => {
    render(<Card variant="outlined">Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('border');
    expect(card).toHaveClass('border-neutral-200');
  });

  it('renders elevated variant', () => {
    render(<Card variant="elevated">Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('shadow-card');
  });
});

describe('CardHeader component', () => {
  it('renders children', () => {
    render(<CardHeader>Header content</CardHeader>);
    expect(screen.getByText('Header content')).toBeInTheDocument();
  });

  it('applies default styling', () => {
    render(<CardHeader>Header</CardHeader>);
    const header = screen.getByText('Header').closest('div');
    expect(header).toHaveClass('border-b');
    expect(header).toHaveClass('px-4');
    expect(header).toHaveClass('py-3');
  });

  it('accepts custom className', () => {
    render(<CardHeader className="custom-header">Header</CardHeader>);
    const header = screen.getByText('Header').closest('div');
    expect(header).toHaveClass('custom-header');
  });
});

describe('CardContent component', () => {
  it('renders children', () => {
    render(<CardContent>Content area</CardContent>);
    expect(screen.getByText('Content area')).toBeInTheDocument();
  });

  it('applies default padding', () => {
    render(<CardContent>Content</CardContent>);
    const content = screen.getByText('Content').closest('div');
    expect(content).toHaveClass('p-4');
  });

  it('accepts custom className', () => {
    render(<CardContent className="custom-content">Content</CardContent>);
    const content = screen.getByText('Content').closest('div');
    expect(content).toHaveClass('custom-content');
  });
});

describe('CardFooter component', () => {
  it('renders children', () => {
    render(<CardFooter>Footer content</CardFooter>);
    expect(screen.getByText('Footer content')).toBeInTheDocument();
  });

  it('applies default styling', () => {
    render(<CardFooter>Footer</CardFooter>);
    const footer = screen.getByText('Footer').closest('div');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('px-4');
    expect(footer).toHaveClass('py-3');
  });

  it('accepts custom className', () => {
    render(<CardFooter className="custom-footer">Footer</CardFooter>);
    const footer = screen.getByText('Footer').closest('div');
    expect(footer).toHaveClass('custom-footer');
  });
});
