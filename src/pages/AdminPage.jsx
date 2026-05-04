import { Plus, Shield } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { adminAddCredits } from "../lib/api";
import { getSpreadName } from "../lib/spreads";
import { supabase } from "../lib/supabaseClient";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [credits, setCredits] = useState([]);
  const [readings, setReadings] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [amount, setAmount] = useState(3);
  const [message, setMessage] = useState("");

  async function load() {
    const [{ data: usersData }, { data: creditData }, { data: readingData }] = await Promise.all([
      supabase.from("users").select("*").order("created_at", { ascending: false }),
      supabase.from("user_credits").select("*"),
      supabase.from("readings").select("*").order("created_at", { ascending: false }).limit(50),
    ]);

    setUsers(usersData || []);
    setCredits(creditData || []);
    setReadings(readingData || []);
    setSelectedUser((usersData || [])[0]?.id || "");
  }

  useEffect(() => {
    load();
  }, []);

  const metrics = useMemo(() => {
    const activeUsers = new Set(readings.map((reading) => reading.user_id)).size;
    return {
      totalUsers: users.length,
      totalReadings: readings.length,
      creditsConsumed: readings.length,
      activeUsers,
    };
  }, [users, readings]);

  function creditFor(userId) {
    return credits.find((entry) => entry.user_id === userId)?.credits ?? 0;
  }

  async function addCredits(event) {
    event.preventDefault();
    setMessage("");

    try {
      await adminAddCredits({ userId: selectedUser, credits: amount });
      setMessage("Creditos adicionados.");
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="page-stack">
      <section className="section-heading">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Gestao basica</h1>
        </div>
        <Shield size={32} />
      </section>

      <section className="metric-grid">
        <article>
          <span>Usuarios</span>
          <strong>{metrics.totalUsers}</strong>
        </article>
        <article>
          <span>Tiragens</span>
          <strong>{metrics.totalReadings}</strong>
        </article>
        <article>
          <span>Creditos consumidos</span>
          <strong>{metrics.creditsConsumed}</strong>
        </article>
        <article>
          <span>Usuarios ativos</span>
          <strong>{metrics.activeUsers}</strong>
        </article>
      </section>

      <form className="admin-credit-form" onSubmit={addCredits}>
        <label>
          Usuario
          <select value={selectedUser} onChange={(event) => setSelectedUser(event.target.value)}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name || user.email} - {creditFor(user.id)} creditos
              </option>
            ))}
          </select>
        </label>
        <label>
          Creditos
          <input type="number" min="1" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </label>
        <button className="primary-button" type="submit" disabled={!selectedUser}>
          <Plus size={18} />
          Adicionar creditos
        </button>
      </form>
      {message && <p className="form-success">{message}</p>}

      <section className="admin-grid">
        <article className="admin-panel">
          <h2>Usuarios cadastrados</h2>
          {users.map((user) => (
            <div className="admin-row" key={user.id}>
              <span>{user.name || "Sem nome"}</span>
              <small>{user.email}</small>
              <strong>{creditFor(user.id)} creditos</strong>
            </div>
          ))}
        </article>
        <article className="admin-panel">
          <h2>Tiragens realizadas</h2>
          {readings.map((reading) => (
            <div className="admin-row" key={reading.id}>
              <span>{getSpreadName(reading.spread_type)}</span>
              <small>{reading.question}</small>
              <strong>{new Date(reading.created_at).toLocaleDateString("pt-BR")}</strong>
            </div>
          ))}
        </article>
      </section>
    </main>
  );
}
