import { ArrowLeft, Mail, Sparkles } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Disclaimer } from "../components/Disclaimer";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

const labels = {
  login: {
    title: "Login",
    action: "Entrar",
    helper: "Acesse suas tiragens salvas e continue sua jornada simbolica.",
  },
  signup: {
    title: "Cadastro",
    action: "Criar conta",
    helper: "Crie uma conta para salvar leituras, notas e acompanhar seus simbolos.",
  },
  reset: {
    title: "Recuperacao de senha",
    action: "Enviar link",
    helper: "Receba um link seguro para redefinir seu acesso.",
  },
};

export default function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const copy = labels[mode];

  if (user && mode !== "reset") {
    return <Navigate to="/" replace />;
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (mode === "login") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (signInError) return setError(signInError.message);
      navigate("/");
      return;
    }

    if (mode === "signup") {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });
      setLoading(false);
      if (signUpError) return setError(signUpError.message);
      setMessage("Conta criada. Se a confirmacao por email estiver ativa, confirme antes de entrar.");
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    setLoading(false);
    if (resetError) return setError(resetError.message);
    setMessage("Enviamos as instrucoes para seu email.");
  }

  return (
    <main className="auth-shell">
      <section className="auth-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Voltar
        </Link>
        <div>
          <span className="eyebrow">Cosmovisão Tarot</span>
          <h1>{copy.title}</h1>
          <p>{copy.helper}</p>
        </div>
        <Disclaimer />
      </section>

      <section className="auth-panel">
        <form onSubmit={submit} className="form-card">
          <Sparkles size={24} />
          {mode === "signup" && (
            <label>
              Nome
              <input value={name} onChange={(event) => setName(event.target.value)} required />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          {mode !== "reset" && (
            <label>
              Senha
              <input
                type="password"
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
          )}
          {error && <p className="form-error">{error}</p>}
          {message && <p className="form-success">{message}</p>}
          <button className="primary-button" type="submit" disabled={loading}>
            <Mail size={18} />
            {loading ? "Aguarde..." : copy.action}
          </button>
          <div className="auth-links">
            {mode !== "login" && <Link to="/login">Ja tenho conta</Link>}
            {mode !== "signup" && <Link to="/cadastro">Criar conta</Link>}
            {mode !== "reset" && <Link to="/recuperar-senha">Recuperar senha</Link>}
          </div>
        </form>
      </section>
    </main>
  );
}
