import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MyScorecardPage } from './MyScorecardPage';

jest.mock('@backstage/plugin-permission-react', () => ({
  usePermission: jest.fn(),
  RequirePermission: jest.fn(({ children }: any) => children),
}));

jest.mock('@backstage/core-components', () => ({
  ...jest.requireActual('@backstage/core-components'),
  Page: ({ children }: any) => <div>{children}</div>,
  Content: ({ children }: any) => <div>{children}</div>,
  Header: () => <div data-testid="mock-header" />,
  Progress: () => <div data-testid="mock-progress" />,
  EmptyState: ({ title }: any) => <div>{title}</div>,
  ResponseErrorPanel: ({ error }: any) => <div>{error.message}</div>,
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => jest.fn(),
}));

import { usePermission } from '@backstage/plugin-permission-react';

const mockUsePermission = usePermission as jest.MockedFunction<
  typeof usePermission
>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={createTheme()}>{children}</ThemeProvider>
);

describe('MyScorecardPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows loading state while permission is loading', () => {
    mockUsePermission.mockReturnValue({
      loading: true,
      allowed: false,
    });
    render(<MyScorecardPage />, { wrapper: TestWrapper });
    expect(screen.getByTestId('mock-progress')).toBeInTheDocument();
  });

  it('shows permission denied when not allowed', () => {
    mockUsePermission.mockReturnValue({
      loading: false,
      allowed: false,
    });
    render(<MyScorecardPage />, { wrapper: TestWrapper });
    expect(screen.getByText('Permission required')).toBeInTheDocument();
  });

  it('renders the page header when allowed', async () => {
    mockUsePermission.mockReturnValue({
      loading: false,
      allowed: true,
    });
    render(<MyScorecardPage />, { wrapper: TestWrapper });
    await waitFor(() => {
      expect(screen.getByTestId('mock-header')).toBeInTheDocument();
    });
  });
});
