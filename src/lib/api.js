import { supabase } from "./supabaseClient";

async function authHeaders() {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function parseResponse(response) {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "Nao foi possivel concluir a operacao.");
  }

  return payload;
}

export async function createReading({ question, spreadType }) {
  const response = await fetch("/api/generate-reading", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await authHeaders()),
    },
    body: JSON.stringify({ question, spreadType }),
  });

  return parseResponse(response);
}

export async function buyCredits(packageId) {
  const response = await fetch("/api/purchase-credits", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await authHeaders()),
    },
    body: JSON.stringify({ packageId }),
  });

  return parseResponse(response);
}

export async function adminAddCredits({ userId, credits }) {
  const response = await fetch("/api/admin-add-credits", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await authHeaders()),
    },
    body: JSON.stringify({ userId, credits: Number(credits) }),
  });

  return parseResponse(response);
}
