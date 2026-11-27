import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getToken } from '@/lib/api';

export function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user || !getToken()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}