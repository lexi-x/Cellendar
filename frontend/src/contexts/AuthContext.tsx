import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AuthService, { User, AuthSession } from '../services/AuthService';

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string) => Promise<{ success: boolean; error?: string; data?: any }>;
  signOut: () => Promise<void>;
  completeOnboarding: (user: User, session: AuthSession) => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [skipAuthListener, setSkipAuthListener] = useState(false);

  useEffect(() => {
    // Check for existing session on app start
    checkAuthState();

    // Listen for auth state changes
    const { data: { subscription } } = AuthService.onAuthStateChange(
      async (event, session) => {
        // Skip listener updates during registration flow
        if (skipAuthListener && event === 'SIGNED_IN') {
          return;
        }
        
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          setSession(session);
          setUser(session?.user || null);
        } else if (event === 'SIGNED_OUT') {
          setSession(null);
          setUser(null);
        }
        setLoading(false);
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const checkAuthState = async () => {
    try {
      const currentSession = await AuthService.getCurrentSession();
      const currentUser = await AuthService.getCurrentUser();

      if (currentSession && currentUser) {
        setSession(currentSession);
        setUser(currentUser);
      } else {
        // Try to get from storage
        const storedSession = await AuthService.getStoredSession();
        const storedUser = await AuthService.getStoredUser();

        if (storedSession && storedUser) {
          setSession(storedSession);
          setUser(storedUser);
        }
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await AuthService.signIn(email, password);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setSession(response.data.session);
        return { success: true };
      } else {
        return { success: false, error: response.error };
      }
    } catch (error) {
      return { success: false, error: 'Sign in failed' };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    setSkipAuthListener(true); // Prevent auth listener from setting state
    try {
      const response = await AuthService.register(email, password);
      
      if (response.success && response.data) {
        // Don't set user/session here - let onboarding flow handle it
        // This prevents auto-navigation to Main screen
        return { 
          success: true, 
          data: response.data 
        };
      } else {
        setSkipAuthListener(false);
        return { success: false, error: response.error };
      }
    } catch (error) {
      setSkipAuthListener(false);
      return { success: false, error: 'Sign up failed' };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      await AuthService.signOut();
      setUser(null);
      setSession(null);
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setLoading(false);
    }
  };

  const completeOnboarding = async (user: User, session: AuthSession) => {
    setSkipAuthListener(false); // Re-enable auth listener
    // Store session now that onboarding is complete
    await AuthService.storeSession(session);
    setUser(user);
    setSession(session);
  };

  const value: AuthContextType = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    completeOnboarding,
    isAuthenticated: !!user && !!session,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
