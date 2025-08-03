import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SettingsProvider } from '@/lib/settings-provider';
import { PrivacyProvider } from './context/privacy-context';
import { AuthProvider } from './context/auth-context';
import { AppRoutes } from './routes';
import { useState } from 'react';
import { useAuthErrorHandler } from './hooks/use-auth-error-handler';
import { AuthStatus } from './components/auth-status';
import { ErrorBoundary } from './components/error-boundary';

function AppContent() {
  useAuthErrorHandler();
  
  return (
    <AuthStatus>
      <AppRoutes />
    </AuthStatus>
  );
}

function App() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 5 * 60 * 1000,
            retry: (failureCount, error: any) => {
              // Don't retry on authentication errors
              if (error?.response?.status === 401) {
                return false;
              }
              // Don't retry on 403, 404, 422 errors
              if ([403, 404, 422].includes(error?.response?.status)) {
                return false;
              }
              // Retry up to 2 times for other errors
              return failureCount < 2;
            },
          },
          mutations: {
            onError: (error: any) => {
              // Handle authentication errors
              if (error?.response?.status === 401) {
                // Don't show toast for auth errors as they're handled by the API client
                return;
              }
              
              // Handle other errors - these will be handled by the global error handler
              console.error('Mutation error:', error);
            },
          },
        },
      }),
  );
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <PrivacyProvider>
            <SettingsProvider>
              <AppContent />
            </SettingsProvider>
          </PrivacyProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;