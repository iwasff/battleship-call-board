"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.replace("/game.html");
  }, []);

  return (
    <main className="redirect-shell">
      <p>正在进入海战棋盘…</p>
      <a href="/game.html">如果没有自动进入，请点这里</a>
    </main>
  );
}
