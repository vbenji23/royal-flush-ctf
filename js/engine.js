// Moteur commun : hachage, déchiffrement des flags, progression.
const RF = {
  async sha(s) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return new Uint8Array(b);
  },
  hex(u) { return [...u].map(x => x.toString(16).padStart(2, "0")).join(""); },
  async hash(s) { return RF.hex(await RF.sha(s)); },
  async stream(secret, n) {
    const out = new Uint8Array(n); let i = 0, blk = 0;
    while (i < n) { for (const x of await RF.sha(secret + ":" + blk++)) { if (i < n) out[i++] = x; } }
    return out;
  },
  // Renvoie le texte déchiffré, ou null si le secret est faux.
  async open(b64, secret) {
    try {
      const c = Uint8Array.from(atob(b64), ch => ch.charCodeAt(0));
      const k = await RF.stream(secret, c.length);
      const t = new TextDecoder("utf-8", { fatal: true }).decode(c.map((x, i) => x ^ k[i]));
      return t.startsWith("OK|") ? t.slice(3) : null;
    } catch (e) { return null; }
  },
  _mem: {},
  get(k) { try { return localStorage.getItem(k); } catch (e) { return RF._mem[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { RF._mem[k] = v; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { delete RF._mem[k]; } },
  storageOK() { try { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); return true; } catch (e) { return false; } },
  showFlag(el, flag) {
    el.innerHTML = `<div class="flagbox"><span>Flag récupéré</span><code>${flag}</code>
      <button class="btn small" onclick="navigator.clipboard&&navigator.clipboard.writeText('${flag}');this.textContent='Copié ✓'">Copier</button>
      <a class="btn small gold" href="index.html">Retour au QG</a></div>`;
  },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
};
