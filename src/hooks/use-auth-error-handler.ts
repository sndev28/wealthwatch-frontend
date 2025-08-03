import { useEffect } from 'react';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/context/auth-context';

export const useAuthErrorHandler = () => {
  const { logout } = useAuth();

  useEffect(() => {
    const handleAuthLogout = (event: CustomEvent) => {
      const message = event.detail?.message || 'Your session has expired. Please log in again.';
      
      toast({
        title: 'Session Expired',
        description: message,
        variant: 'destructive',
      });
    };

    const handleApiError = (event: CustomEvent) => {
      const { status, message } = event.detail;
      
      // Don't show toast for 401 errors as they're handled by the logout event
      if (status === 401) {
        return;
      }

      // Show toast for other API errors
      toast({
        title: 'API Error',
        description: message,
        variant: 'destructive',
      });
    };

    window.addEventListener('auth:logout', handleAuthLogout as EventListener);
    window.addEventListener('api:error', handleApiError as EventListener);

    return () => {
      window.removeEventListener('auth:logout', handleAuthLogout as EventListener);
      window.removeEventListener('api:error', handleApiError as EventListener);
    };
  }, [logout]);

  return null;
}; 