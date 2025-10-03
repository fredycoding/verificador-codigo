"use client";
import { useState } from "react";

export default function Page() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        setStatus("ok");
      } else {
        setStatus("fail");
      }
    } catch (err) {
      setStatus("fail");
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Verificar código</h1>
        <p>Ingresa tu código secreto para continuar</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Código"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit">Verificar</button>
        </form>
        {status === "ok" && <p className="success">✅ Código correcto</p>}
        {status === "fail" && <p className="error">❌ Código incorrecto</p>}
        {status === "loading" && <p>⏳ Verificando...</p>}
      </div>
    </div>
  );
}
