import { useCallback } from 'react';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/auth.api';
import { storeTokens, clearTokens } from '../api/client';
import {
  LoginRequest,
  RegisterRequest,
  OTPRequest,
  OTPVerifyRequest,
  ForgetPasswordRequest,
  ResetPasswordRequest,
} from '../types';

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isOnboarded,
    isLoading,
    setAuth,
    setUser,
    setOnboarded,
    logout: storeLogout,
    setLoading,
  } = useAuthStore();

  const login = useCallback(
    async (data: LoginRequest) => {
      setLoading(true);
      try {
        const response = await authApi.login(data);
        await storeTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        setAuth(response.data);
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading]
  );

  const register = useCallback(
    async (data: RegisterRequest) => {
      setLoading(true);
      try {
        const response = await authApi.register(data);
        await storeTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        setAuth(response.data);
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading]
  );

  const sendOTP = useCallback(async (data: OTPRequest) => {
    return authApi.sendOTP(data);
  }, []);

  const verifyOTP = useCallback(
    async (data: OTPVerifyRequest) => {
      setLoading(true);
      try {
        const response = await authApi.verifyOTP(data);
        await storeTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        setAuth(response.data);
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading]
  );

  const forgotPassword = useCallback(async (data: ForgetPasswordRequest) => {
    return authApi.forgotPassword(data);
  }, []);

  const resetPassword = useCallback(async (data: ResetPasswordRequest) => {
    return authApi.resetPassword(data);
  }, []);

  const googleLogin = useCallback(
    async (idToken: string) => {
      setLoading(true);
      try {
        const response = await authApi.googleLogin(idToken);
        await storeTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        setAuth(response.data);
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading]
  );

  const appleLogin = useCallback(
    async (identityToken: string) => {
      setLoading(true);
      try {
        const response = await authApi.appleLogin(identityToken);
        await storeTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        setAuth(response.data);
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      await clearTokens();
      storeLogout();
    }
  }, [storeLogout]);

  const updateProfile = useCallback(
    async (data: Parameters<typeof authApi.updateProfile>[0]) => {
      const response = await authApi.updateProfile(data);
      setUser(response.data);
      return response.data;
    },
    [setUser]
  );

  const completeOnboarding = useCallback(() => {
    setOnboarded(true);
    if (user) {
      setUser({ ...user, isOnboarded: true });
    }
  }, [setOnboarded, setUser, user]);

  return {
    user,
    isAuthenticated,
    isOnboarded,
    isLoading,
    login,
    register,
    sendOTP,
    verifyOTP,
    forgotPassword,
    resetPassword,
    googleLogin,
    appleLogin,
    logout,
    updateProfile,
    completeOnboarding,
  };
};