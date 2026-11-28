import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';

import {
  api,
  clearToken,
  getToken,
  setToken,
} from '@/lib/api';

import type { User } from '@/types/user';

interface AuthContextData {
  user: User | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData,
);

function consumeTokenFromUrl() {
  const url = new URL(window.location.href);
  const token = url.searchParams.get('token');

  if (token) {
    setToken(token);

    url.searchParams.delete('token');

    window.history.replaceState(
      window.history.state,
      '',
      url.pathname + url.search + url.hash,
    );
  }
}

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const requestVersion = useRef(0);

  async function refreshUser() {
    const version = ++requestVersion.current;

    consumeTokenFromUrl();

    const token = getToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await api.get<User>('/auth/me');

      if (version === requestVersion.current) {
        setUser(response.data);
      }
    } catch {
      if (version === requestVersion.current) {
        clearToken();
        setUser(null);
      }
    } finally {
      if (version === requestVersion.current) {
        setLoading(false);
      }
    }
  }

  function logout() {
    requestVersion.current++;

    clearToken();
    setUser(null);
    setLoading(false);
  }

  useEffect(() => {
    void refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}