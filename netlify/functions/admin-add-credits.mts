import type { Config } from "@netlify/functions";
import { json, methodNotAllowed } from "./_shared/http.mts";
import { requireAdmin } from "./_shared/supabase.mts";

export default async (req: Request) => {
  if (req.method !== "POST") return methodNotAllowed();

  const auth = await requireAdmin(req);
  if (!auth.user || !auth.supabase) return json({ error: auth.error || "Nao autenticado." }, 401);
  if (!auth.isAdmin) return json({ error: "Acesso administrativo necessario." }, 403);

  const body = await req.json();
  const userId = String(body.userId || "");
  const credits = Number(body.credits || 0);

  if (!userId || !Number.isFinite(credits) || credits < 1) {
    return json({ error: "Usuario e creditos sao obrigatorios." }, 400);
  }

  const { error } = await auth.supabase.rpc("admin_add_credits", {
    p_user_id: userId,
    p_credits: credits,
  });

  if (error) return json({ error: error.message }, 400);

  return json({ ok: true });
};

export const config: Config = {
  path: "/api/admin-add-credits",
  method: "POST",
};
