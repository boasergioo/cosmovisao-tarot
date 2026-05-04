import { createClient } from "@supabase/supabase-js";
import { getEnv } from "./env.mts";

export function getServiceClient() {
  const url = getEnv("VITE_SUPABASE_URL") || getEnv("SUPABASE_URL");
  const key = getEnv("SUPABASE_SERVICE_ROLE_KEY") || getEnv("SUPABASE_SECRET_KEY");

  if (!url || !key) {
    throw new Error("Supabase server credentials are not configured.");
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function getAuthenticatedUser(req: Request) {
  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "");

  if (!token) {
    return { user: null, error: "Sessao ausente." };
  }

  const supabase = getServiceClient();
  const { data, error } = await supabase.auth.getUser(token);

  return {
    user: data.user,
    error: error?.message,
    supabase,
  };
}

export async function requireAdmin(req: Request) {
  const auth = await getAuthenticatedUser(req);

  if (!auth.user || !auth.supabase) {
    return { ...auth, isAdmin: false };
  }

  const { data } = await auth.supabase
    .from("users")
    .select("is_admin")
    .eq("id", auth.user.id)
    .maybeSingle();

  return { ...auth, isAdmin: Boolean(data?.is_admin) };
}
