import { useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, logout, setUser } =
    useAuthStore();
  const navigate = useNavigate();

  const handleLogin = useCallback(
    (user: any, accessToken: string, refreshToken: string) => {
      login(user, accessToken, refreshToken);
      toast.success(`Welcome back, ${user.name}!`);

      switch (user.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'seller':
          navigate('/seller');
          break;
        default:
          navigate('/');
      }
    },
    [login, navigate]
  );

  const handleLogout = useCallback(() => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  }, [logout, navigate]);

  const isAdmin = user?.role === 'admin';
  const isSeller = user?.role === 'seller';
  const isCustomer = user?.role === 'customer';

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin,
    isSeller,
    isCustomer,
    login: handleLogin,
    logout: handleLogout,
    setUser,
  };
}