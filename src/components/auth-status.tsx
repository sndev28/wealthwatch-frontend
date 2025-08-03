import React from 'react';
import { useAuth } from '@/context/auth-context';
import { Loader2 } from 'lucide-react';

interface AuthStatusProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const AuthStatus: React.FC<AuthStatusProps> = ({ 
  children, 
  fallback = (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex items-center space-x-2">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span>Loading...</span>
      </div>
    </div>
  ) 
}) => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}; 