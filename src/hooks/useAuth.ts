import { useState, useEffect } from 'react';
import { toast } from 'sonner';

interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  organizationId: string;
  organizationName: string;
}

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verifica se há usuário salvo no localStorage ao carregar
    const storedUser = localStorage.getItem('user');
    const accessToken = localStorage.getItem('accessToken');

    if (storedUser && accessToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signIn = async (login: string, password: string, organizationId: string) => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock de login - aceita qualquer credencial para desenvolvimento
      const mockUser: User = {
        id: '1',
        username: login.includes('@') ? login.split('@')[0] : login,
        email: login.includes('@') ? login : `${login}@storgecare.com`,
        fullName: 'Dr. João Silva',
        organizationId: organizationId || 'org-001',
        organizationName: 'Storge Care Hospital'
      };

      const mockResponse: AuthResponse = {
        accessToken: `mock-token-${Date.now()}`,
        refreshToken: `mock-refresh-${Date.now()}`,
        tokenType: 'Bearer',
        expiresIn: 3600,
        user: mockUser
      };

      // Salva tokens e user no localStorage
      localStorage.setItem('accessToken', mockResponse.accessToken);
      localStorage.setItem('refreshToken', mockResponse.refreshToken);
      localStorage.setItem('user', JSON.stringify(mockResponse.user));

      setUser(mockResponse.user);
      toast.success('Login realizado com sucesso!');
      return { error: null };
    } catch (error: any) {
      const message = error.message || 'Erro ao fazer login';
      toast.error(message);
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    username: string,
    email: string,
    password: string,
    registrationNumber: string,
    fullName: string,
    area?: string
  ) => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock de cadastro
      const mockUser: User = {
        id: Date.now().toString(),
        username,
        email,
        fullName,
        organizationId: 'org-001',
        organizationName: 'Storge Care Hospital'
      };

      const mockResponse: AuthResponse = {
        accessToken: `mock-token-${Date.now()}`,
        refreshToken: `mock-refresh-${Date.now()}`,
        tokenType: 'Bearer',
        expiresIn: 3600,
        user: mockUser
      };

      // Salva tokens e user no localStorage
      localStorage.setItem('accessToken', mockResponse.accessToken);
      localStorage.setItem('refreshToken', mockResponse.refreshToken);
      localStorage.setItem('user', JSON.stringify(mockResponse.user));

      setUser(mockResponse.user);
      toast.success('Cadastro realizado com sucesso!');
      return { error: null };
    } catch (error: any) {
      const message = error.message || 'Erro ao criar conta';
      toast.error(message);
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 300));

      // Limpa localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');

      setUser(null);
      toast.success('Logout realizado com sucesso!');
    } catch (error) {
      toast.error('Erro ao fazer logout');
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    isAuthenticated: !!user,
  };
}
