"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthContextType } from '@/types/auth'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { ReactNode: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [allUsers, setAllUsers] = useState<User[]>([])

  useEffect(() => {
    console.log("[AuthContext Init] Iniciando verificação de sessão e usuários no localStorage...");
    const savedUser = localStorage.getItem('user')

    try {
      // Define os usuários mockados que sempre existirão
      const initialMockUsers: User[] = [
        {
          id: '1',
          name: 'Admin Master',
          email: 'GesildoADM@gmail.com',
          password: '3360',
          role: 'admin',
          createdAt: new Date(), // Garante que createdAt é um objeto Date
          lastActivity: new Date(), // Inicializa lastActivity
        },
        {
          id: '4',
          name: 'Novo Administrador',
          email: 'novo.admin@example.com',
          password: 'adminpass',
          role: 'admin',
          createdAt: new Date(),
          lastActivity: new Date(),
        },
        {
          id: '5',
          name: 'Novo Operador',
          email: 'isac@gmail.com',
          password: '3360',
          role: 'operator',
          createdAt: new Date(),
          lastActivity: new Date(),
        },
      ];
      console.log("[AuthContext Init] Usuários mockados iniciais definidos:", initialMockUsers.map(u => u.email));

      // Sempre inicializa allUsers com os usuários mockados e salva no localStorage
      setAllUsers(initialMockUsers);
      localStorage.setItem('allUsers', JSON.stringify(initialMockUsers));
      console.log("[AuthContext Init] Usuários finalizados (apenas mockados) e salvos:", initialMockUsers.map(u => u.email));

      // Tenta carregar o usuário logado (se houver)
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser)
        // Verifica se o usuário salvo ainda existe na lista de mockUsers
        const foundInMock = initialMockUsers.find(u => u.id === parsedUser.id && u.email === parsedUser.email);
        if (foundInMock) {
          setUser(parsedUser)
          setIsAuthenticated(true)
          console.log("[AuthContext Init] Usuário logado encontrado e válido no localStorage:", parsedUser.email);
        } else {
          // Se o usuário salvo não estiver na lista de mockUsers, desloga
          localStorage.removeItem('user');
          console.log("[AuthContext Init] Usuário logado no localStorage não é mais válido, deslogando.");
        }
      }

    } catch (e) {
      console.error("[AuthContext Init] Erro geral ao inicializar AuthContext:", e);
      localStorage.removeItem('user');
      localStorage.removeItem('allUsers');
      setAllUsers([]);
    } finally {
      setIsLoading(false);
      console.log("[AuthContext Init] Carregamento inicial concluído.");
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log(`[AuthContext Login] Tentativa de login para o email: ${email}`);
    console.log("[AuthContext Login] Usuários disponíveis para busca:", allUsers.map(u => ({ email: u.email, role: u.role, id: u.id })));

    const foundUser = allUsers.find(u => u.email === email && u.password === password)
    
    if (foundUser) {
      console.log(`[AuthContext Login] Usuário encontrado: ${foundUser.email} com perfil ${foundUser.role} (ID: ${foundUser.id})`);
      const userWithLogin = { ...foundUser, lastLogin: new Date(), lastActivity: new Date() } // Atualiza lastLogin e lastActivity
      setUser(userWithLogin)
      setIsAuthenticated(true)
      localStorage.setItem('user', JSON.stringify(userWithLogin))
      
      setAllUsers(prevUsers => {
        const updatedUsers = prevUsers.map(u => u.id === foundUser.id ? userWithLogin : u);
        localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
        return updatedUsers;
      });

      console.log(`[AuthContext Login] Login bem-sucedido para o usuário: ${email}`);
      return true
    }
    console.warn(`[AuthContext Login] Falha no login: Email ou senha incorretos para ${email}. Usuário não encontrado.`);
    return false
  }

  const logout = () => {
    console.log("[AuthContext] Realizando logout...");
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
    console.log("[AuthContext] Logout concluído.");
  }

  const addUser = (newUser: User) => {
    setAllUsers(prevUsers => {
      const updatedUsers = [...prevUsers, newUser];
      localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
      return updatedUsers;
    });
    console.log("[AuthContext] Usuário adicionado:", newUser.email);
  };

  const updateUser = (updatedUser: User) => {
    setAllUsers(prevUsers => {
      const updatedUsers = prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
      localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
      return updatedUsers;
    });
    if (user && user.id === updatedUser.id) {
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    console.log("[AuthContext] Usuário atualizado:", updatedUser.email);
  };

  const deleteUser = (userId: string) => {
    setAllUsers(prevUsers => {
      const updatedUsers = prevUsers.filter(u => u.id !== userId);
      localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
      return updatedUsers;
    });
    console.log("[AuthContext] Usuário excluído:", userId);
  };

  const recordActivity = (userId: string) => {
    setAllUsers(prevUsers => {
      const updatedUsers = prevUsers.map(u =>
        u.id === userId ? { ...u, lastActivity: new Date() } : u
      );
      localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
      return updatedUsers;
    });
    if (user && user.id === userId) {
      setUser(prevUser => prevUser ? { ...prevUser, lastActivity: new Date() } : null);
      localStorage.setItem('user', JSON.stringify(user ? { ...user, lastActivity: new Date() } : null));
    }
    console.log(`[AuthContext] Atividade registrada para o usuário: ${userId}`);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isLoading, allUsers, addUser, updateUser, deleteUser, recordActivity }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}
