import { useEffect, useMemo, useState } from "react";
import { hasSupabaseEnv, supabase } from "./lib/supabaseClient";

export default function App() {
  const [sessionStatus, setSessionStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    async function checkSupabase() {
      if (!hasSupabaseEnv) {
        setSessionStatus("missing-env");
        return;
      }

      const { error } = await supabase.auth.getSession();
      if (!active) return;
      setSessionStatus(error ? "error" : "ready");
    }

    checkSupabase();

    return () => {
      active = false;
    };
  }, []);

  const status = useMemo(() => {
    if (sessionStatus === "ready") {
      return {
        label: "Supabase conectado",
        detail: "As variaveis de ambiente estao presentes e o cliente inicializou.",
        tone: "good",
      };
    }

    if (sessionStatus === "missing-env") {
      return {
        label: "Aguardando variaveis",
        detail: "Preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY para ativar a conexao.",
        tone: "warn",
      };
    }

    if (sessionStatus === "error") {
      return {
        label: "Credenciais invalidas",
        detail: "Revise a URL e a chave publica configuradas para o projeto Supabase.",
        tone: "bad",
      };
    }

    return {
      label: "Verificando Supabase",
      detail: "O app esta conferindo a configuracao inicial.",
      tone: "neutral",
    };
  }, [sessionStatus]);

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Projeto conectado para deploy</p>
        <h1>Cosmovisao Tarot</h1>
        <p>
          Base Vite + React preparada para GitHub, Netlify e Supabase.
        </p>
      </section>

      <section className="status-grid" aria-label="Status das integracoes">
        <article className={`status-card ${status.tone}`}>
          <span>Status</span>
          <h2>{status.label}</h2>
          <p>{status.detail}</p>
        </article>

        <article className="status-card">
          <span>Netlify</span>
          <h2>Build configurado</h2>
          <p>O arquivo netlify.toml aponta para npm run build e publica dist.</p>
        </article>

        <article className="status-card">
          <span>GitHub</span>
          <h2>Repositorio local pronto</h2>
          <p>Assim que o remoto existir, este projeto ja pode ser enviado.</p>
        </article>
      </section>
    </main>
  );
}
