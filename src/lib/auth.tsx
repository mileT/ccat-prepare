import { FirebaseError } from "firebase/app";
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  OAuthProvider,
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getFirebaseAuth, isFirebaseConfigured } from "./firebase";

export type AppUser = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  provider: string;
};

export type AuthProviderId = "google" | "facebook" | "apple";

type AuthContextValue = {
  user: AppUser | null;
  loading: boolean;
  configured: boolean;
  error: string | null;
  signInWithProvider: (id: AuthProviderId) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function toAppUser(user: User): AppUser {
  return {
    uid: user.uid,
    displayName: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    provider: user.providerData[0]?.providerId ?? "password",
  };
}

function authMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return "Sign-in was cancelled.";
      case "auth/popup-blocked":
        return "The sign-in popup was blocked. Allow popups and try again.";
      case "auth/account-exists-with-different-credential":
        return "That email is already used with another sign-in method. Try the original provider.";
      case "auth/operation-not-allowed":
        return "That sign-in method is not enabled yet in the Firebase console.";
      case "auth/unauthorized-domain":
        return "This site’s domain is not authorized in Firebase Authentication.";
      case "auth/user-not-found":
      case "auth/invalid-credential":
      case "auth/wrong-password":
        return "Email or password is incorrect.";
      case "auth/email-already-in-use":
        return "An account with that email already exists. Sign in instead.";
      case "auth/weak-password":
        return "Use a password of at least 6 characters.";
      case "auth/invalid-email":
        return "Enter a valid email address.";
      case "auth/too-many-requests":
        return "Too many attempts. Wait a moment and try again.";
      default:
        return error.message;
    }
  }
  if (error instanceof Error) return error.message;
  return "Sign-in failed. Try again.";
}

function oauthProvider(id: AuthProviderId): GoogleAuthProvider | FacebookAuthProvider | OAuthProvider {
  if (id === "google") {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return provider;
  }
  if (id === "facebook") {
    const provider = new FacebookAuthProvider();
    provider.addScope("email");
    return provider;
  }
  const provider = new OAuthProvider("apple.com");
  provider.addScope("email");
  provider.addScope("name");
  return provider;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(() => isFirebaseConfigured());
  const [error, setError] = useState<string | null>(null);
  const configured = isFirebaseConfigured();

  useEffect(() => {
    if (!configured) return;
    const auth = getFirebaseAuth();
    void getRedirectResult(auth).catch((err: unknown) => {
      setError(authMessage(err));
    });
    return onAuthStateChanged(auth, (next) => {
      setUser(next ? toAppUser(next) : null);
      setLoading(false);
    });
  }, [configured]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      configured,
      error,
      clearError: () => setError(null),
      signInWithProvider: async (id) => {
        setError(null);
        const auth = getFirebaseAuth();
        const provider = oauthProvider(id);
        try {
          await signInWithPopup(auth, provider);
        } catch (err) {
          if (err instanceof FirebaseError && err.code === "auth/popup-blocked") {
            await signInWithRedirect(auth, provider);
            return;
          }
          setError(authMessage(err));
          throw err;
        }
      },
      signInWithEmail: async (email, password) => {
        setError(null);
        try {
          await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
        } catch (err) {
          setError(authMessage(err));
          throw err;
        }
      },
      registerWithEmail: async (email, password) => {
        setError(null);
        try {
          await createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
        } catch (err) {
          setError(authMessage(err));
          throw err;
        }
      },
      signOut: async () => {
        setError(null);
        if (!configured) return;
        await firebaseSignOut(getFirebaseAuth());
      },
    }),
    [configured, error, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
