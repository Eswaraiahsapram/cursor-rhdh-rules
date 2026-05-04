import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { PermissionRequiredState } from './PermissionRequiredState';

jest.mock('@backstage/core-components', () => ({
  ...jest.requireActual('@backstage/core-components'),
  EmptyState: ({ title, description, action }: any) => (
    <div>
      <div>{title}</div>
      <div>{description}</div>
      <div>{action}</div>
    </div>
  ),
}));

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={createTheme()}>{children}</ThemeProvider>
);

describe('PermissionRequiredState', () => {
  it('renders the permission required message', () => {
    render(<PermissionRequiredState />, { wrapper: TestWrapper });
    expect(screen.getByText('Permission required')).toBeInTheDocument();
  });

  it('renders the read more button', () => {
    render(<PermissionRequiredState />, { wrapper: TestWrapper });
    expect(screen.getByText(/Read more/)).toBeInTheDocument();
  });
});
