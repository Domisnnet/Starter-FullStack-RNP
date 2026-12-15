import { useEffect, useState } from "react";
import "./App.css";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:3333";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Pronto para usar");
  const [theme, setTheme] = useState("dark");
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await fetch(`${API}/usuarios`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
      setStatus("Conectado ao Back End");
    } catch { setStatus("Back End Offline");
    } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  async function createUser(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    try {
      const res = await fetch(`${API}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error();
      setName(""); setEmail(""); setStatus("Usuário criado com Sucesso");
      load();
    } catch { setStatus("Erro ao criar Usuário"); }
  }

  async function removeUser(id) {
    if (!confirm("Deletar este Usuário?")) return;
    await fetch(`${API}/usuarios/${id}`, { method: "DELETE" });
    setStatus("Usuário Deletado");
    load();
  }

  return (
    <main className="page">
      <header className="topbar glass">
        <div>
          <p className="eyebrow">RNP • React • Node • Prisma</p>
          <h1>Starter - RNP</h1>
          <p className="subtitle">Template Full Stack - RNP</p>
        </div>
        <div className="top-actions">
          <span className="pill">{status}</span>
          <button className="btn ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "🌗 Claro" : "🌑 Escuro"}
          </button>
        </div>
      </header>
      <section className="kpis">
        <div className="kpi glass">
          <span>Total de Usuários:</span>
          <strong>{users.length}</strong>
          <small>em tempo real</small>
        </div>
        <div className="kpi glass">
          <span>Front End:</span>
          <strong>5173</strong>
          <small>React + Vite</small>
        </div>
        <div className="kpi glass">
          <span>Back End:</span>
          <strong>3333</strong>
          <small>Node + Prisma</small>
        </div>
        <div className="kpi glass accent">
          <span>Stack</span>
          <strong>RNP</strong>
          <small>React • Node • Prisma</small>
        </div>
      </section>
      <section className="grid">
        <form className="card glass" onSubmit={createUser}>
          <h2>➕ Cadastrar Usuário</h2>
          <label>Nome
            <input value={name} onChange={(e) => 
              setName(e.target.value)} placeholder="Ex: Dominique Gonçalves" />
          </label>
          <label>E-mail<input value={email} onChange={(e) => 
            setEmail(e.target.value)} placeholder="Ex: domis@exemplo.com" type="email" />
          </label>
          <button className="btn primary" type="submit">Cadastrar</button>
          <p className="hint">POST /usuarios → Back End Node + Prisma</p>
        </form>
        <div className="card glass">
          <div className="card-head">
            <h2>📋 Usuários</h2>
            <button className="btn ghost" 
              onClick={load}>{loading ? "Carregando..." : "↻ Atualizar"}
            </button>
          </div>
          {users.length === 0 ? (
            <div className="empty">
              <p>Nenhum Usuário ainda.</p>
              <small>Cadastre o primeiro ao lado.</small>
            </div>
          ) : (
            <ul className="list">
              {users.map((u) => (
                <li key={u.id}>
                  <div className="avatar">{(u.name || "?").slice(0, 1).toUpperCase()}</div>
                  <div className="user-info"><strong>{u.name}</strong><span>{u.email}</span></div>
                  <button className="btn danger" onClick={() => removeUser(u.id)}>🗑</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <footer>DomisDev • RNP Starter • Power BI + Glassmorphism</footer>
    </main>
  );
}
