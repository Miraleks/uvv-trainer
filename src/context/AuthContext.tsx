import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { getFirebaseErrorMessage, type LocalizedMessage } from '../lib/firebaseErrors';

export interface AuthActionResult {
  ok: boolean;
  error?: LocalizedMessage;
}

export interface AuthContextValue {
  user: User | null;
  authLoading: boolean;
  isConfigured: boolean;
  signIn: (email: string, password: string) => Promise<AuthActionResult>;
  signUp: (email: string, password: string) => Promise<AuthActionResult>;
  signOut: () => Promise<AuthActionResult>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  authLoading: false,
  isConfigured: false,
  signIn: async () => ({ ok: false }),
  signUp: async () => ({ ok: false }),
  signOut: async () => ({ ok: false }),
  resetPassword: async () => ({ ok: false }),
});

const NOT_CONFIGURED_ERROR: LocalizedMessage = {
  de: 'Firebase ist noch nicht konfiguriert (.env prüfen).',
  ru: 'Firebase ещё не настроен (проверьте файл .env).',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = useCallback(async (email: string, password: string): Promise<AuthActionResult> => {
    if (!auth) return { ok: false, error: NOT_CONFIGURED_ERROR };
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getFirebaseErrorMessage(error) };
    }
  }, []);

  const signUp = useCallback(async (email: string, password: string): Promise<AuthActionResult> => {
    if (!auth) return { ok: false, error: NOT_CONFIGURED_ERROR };
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getFirebaseErrorMessage(error) };
    }
  }, []);

  const signOut = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth) return { ok: false, error: NOT_CONFIGURED_ERROR };
    try {
      await firebaseSignOut(auth);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getFirebaseErrorMessage(error) };
    }
  }, []);

  const resetPassword = useCallback(async (email: string): Promise<AuthActionResult> => {
    if (!auth) return { ok: false, error: NOT_CONFIGURED_ERROR };
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getFirebaseErrorMessage(error) };
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authLoading,
      isConfigured: isFirebaseConfigured,
      signIn,
      signUp,
      signOut,
      resetPassword,
    }),
    [user, authLoading, signIn, signUp, signOut, resetPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
