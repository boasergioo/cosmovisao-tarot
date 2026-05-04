import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadAccount(currentSession = session) {
    if (!currentSession?.user) {
      setProfile(null);
      setCredits(0);
      return;
    }

    const userId = currentSession.user.id;
    const [{ data: userData }, { data: creditData }] = await Promise.all([
      supabase.from("users").select("*").eq("id", userId).maybeSingle(),
      supabase.from("user_credits").select("credits").eq("user_id", userId).maybeSingle(),
    ]);

    setProfile(userData);
    setCredits(creditData?.credits ?? 0);
  }

  useEffect(() => {
    let active = true;

    async function init() {
      const { data } = await supabase.auth.getSession();
      if (!active) return;

      setSession(data.session);
      await loadAccount(data.session);
      setLoading(false);
    }

    init();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      loadAccount(nextSession);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      credits,
      loading,
      isAdmin: Boolean(profile?.is_admin),
      refreshAccount: () => loadAccount(session),
    }),
    [session, profile, credits, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
