"use client";
export function ConsentLink() {
  return <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event("mosaico:consent-open"))}>alterar preferências de cookies</button>;
}
