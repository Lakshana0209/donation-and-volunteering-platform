import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMongoAuth } from '../context/MongoAuthContext';

/**
 * Redirects unauthenticated users to /login.
 * Optionally restricts to specific roles — redirects to /dashboard if role mismatch.
 */
export function useAuthGuard(requiredRoles?: string[]) {
  const { isAuthenticated, loading, hasRole } = useMongoAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) { navigate('/login', { replace: true }); return; }
    if (requiredRoles?.length && !hasRole(...requiredRoles)) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, loading, requiredRoles]);

  return { loading, isAuthenticated };
}
