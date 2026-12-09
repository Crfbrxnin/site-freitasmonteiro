import "server-only";
import { createClient, type Client, type InStatement } from "@libsql/client";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import bcrypt from "bcryptjs";
import { SEED_SERVICES } from "./seed-services";
import { SEED_CATEGORIES, SEED_LANDINGS, SEED_POSTS } from "./seed-content";
import { DRAFT_BATCHES } from "./content-drafts";
import { CALENDAR_2027 } from "./calendar-2027";
import { MATERIAL_IMPORTS } from "./material-imports";

const SCHEMA_VERSION = 1;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    name TEXT NOT NULL DEFAULT '',
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('admin','editor')),
    session_version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    last_login_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    data TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS landing_pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    data TEXT NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS materials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    data TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    position INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    cover_image TEXT NOT NULL DEFAULT '',
    cover_alt TEXT NOT NULL DEFAULT '',
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    author TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
    published_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    meta_title TEXT NOT NULL DEFAULT '',
    meta_description TEXT NOT NULL DEFAULT '',
    service_slug TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE INDEX IF NOT EXISTS posts_pub ON posts (status, published_at)`,
  `CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    company TEXT NOT NULL DEFAULT '',
    text TEXT NOT NULL,
    authorized INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    position INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    form TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    company TEXT NOT NULL DEFAULT '',
    cnpj TEXT NOT NULL DEFAULT '',
    company_type TEXT NOT NULL DEFAULT '',
    company_size TEXT NOT NULL DEFAULT '',
    service TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    page TEXT NOT NULL DEFAULT '',
    referrer TEXT NOT NULL DEFAULT '',
    utm_source TEXT NOT NULL DEFAULT '',
    utm_medium TEXT NOT NULL DEFAULT '',
    utm_campaign TEXT NOT NULL DEFAULT '',
    utm_term TEXT NOT NULL DEFAULT '',
    utm_content TEXT NOT NULL DEFAULT '',
    consent_at TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'novo',
    notes TEXT NOT NULL DEFAULT '',
    delivery TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS leads_created ON leads (created_at)`,
  `CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    mime TEXT NOT NULL,
    size INTEGER NOT NULL,
    data BLOB NOT NULL,
    alt TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    path TEXT NOT NULL DEFAULT '',
    label TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE INDEX IF NOT EXISTS events_type ON events (type, created_at)`,
];

function resolveUrl(): string {
  const url = process.env.DATABASE_URL || "file:./data/site.db";
  if (url.startsWith("file:")) {
    const file = url.slice(5);
    const abs = path.isAbsolute(file) ? file : path.join(/* turbopackIgnore: true */ process.cwd(), file);
    mkdirSync(path.dirname(abs), { recursive: true });
    return `file:${abs}`;
  }
  return url;
}

type Global = { __bfDb?: Client; __bfReady?: Promise<void> };
const g = globalThis as unknown as Global;

function client(): Client {
  if (!g.__bfDb) {
    g.__bfDb = createClient({ url: resolveUrl(), authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  }
  return g.__bfDb;
}

async function migrateAndSeed(c: Client) {
  const isFile = resolveUrl().startsWith("file:");
  if (isFile) {
    await c.execute("PRAGMA busy_timeout = 8000");
    await c.execute("PRAGMA journal_mode = WAL").catch(() => undefined);
  }
  await c.execute("PRAGMA foreign_keys = ON");
  await c.batch(SCHEMA, "write");

  const seeded = await c.execute({ sql: "SELECT value FROM meta WHERE key = 'seeded'", args: [] });
  if (seeded.rows.length === 0) {
    const stmts: InStatement[] = [
      { sql: "INSERT OR IGNORE INTO meta (key, value) VALUES ('seeded', ?)", args: [new Date().toISOString()] },
      { sql: "INSERT OR REPLACE INTO meta (key, value) VALUES ('schema_version', ?)", args: [String(SCHEMA_VERSION)] },
    ];
    SEED_SERVICES.forEach(({ slug, title, ...data }, i) =>
      stmts.push({
        sql: "INSERT OR IGNORE INTO services (slug, title, data, position) VALUES (?, ?, ?, ?)",
        args: [slug, title, JSON.stringify(data), i + 1],
      }),
    );
    SEED_LANDINGS.forEach(({ slug, title, ...data }) =>
      stmts.push({
        sql: "INSERT OR IGNORE INTO landing_pages (slug, title, data) VALUES (?, ?, ?)",
        args: [slug, title, JSON.stringify(data)],
      }),
    );
    SEED_CATEGORIES.forEach((cat, i) =>
      stmts.push({
        sql: "INSERT OR IGNORE INTO categories (slug, name, description, position) VALUES (?, ?, ?, ?)",
        args: [cat.slug, cat.name, cat.description, i + 1],
      }),
    );
    SEED_POSTS.forEach((p) =>
      stmts.push({
        sql: `INSERT OR IGNORE INTO posts (slug, title, excerpt, content, cover_image, cover_alt, category_id, author, status,
                published_at, meta_title, meta_description, service_slug)
              VALUES (?, ?, ?, ?, ?, ?, (SELECT id FROM categories WHERE slug = ?), ?, 'published', ?, ?, ?, ?)`,
        args: [p.slug, p.title, p.excerpt, p.content, p.coverImage, p.coverAlt, p.category, "Bruno Freitas", p.publishedAt, p.metaTitle, p.metaDescription, p.serviceSlug],
      }),
    );
    await c.batch(stmts, "write");
  }

  // Lotes de artigos novos: entram uma única vez, sempre como rascunho, para revisão no painel.
  for (const batch of DRAFT_BATCHES) {
    const done = await c.execute({ sql: "SELECT value FROM meta WHERE key = ?", args: [batch.key] });
    if (done.rows.length) continue;
    const stmts: InStatement[] = batch.posts.map((p) => ({
      sql: `INSERT OR IGNORE INTO posts (slug, title, excerpt, content, cover_image, cover_alt, category_id, author, status,
              published_at, meta_title, meta_description, service_slug)
            VALUES (?, ?, ?, ?, ?, ?, (SELECT id FROM categories WHERE slug = ?), ?, ?, ?, ?, ?, ?)`,
      args: [p.slug, p.title, p.excerpt, p.content, p.coverImage, p.coverAlt, p.category, "Bruno Freitas", batch.publish ? "published" : "draft", new Date().toISOString(), p.metaTitle, p.metaDescription, p.serviceSlug],
    }));
    stmts.push({ sql: "INSERT OR IGNORE INTO meta (key, value) VALUES (?, ?)", args: [batch.key, new Date().toISOString()] });
    await c.batch(stmts, "write");
  }

  // Importação única do calendário de 2027. Só preenche se os meses ainda estiverem vazios: nunca sobrescreve o que foi editado no painel.
  const calDone = await c.execute("SELECT value FROM meta WHERE key = 'calendar_import_2027'");
  if (calDone.rows.length === 0) {
    const row = await c.execute("SELECT value FROM settings WHERE key = 'calendario'");
    let stored: Record<string, unknown> = {};
    try {
      stored = row.rows[0] ? JSON.parse(String(row.rows[0].value)) : {};
    } catch {
      stored = {};
    }
    const empty = CALENDAR_2027.every((_, i) => !String(stored[`m${i + 1}`] ?? "").trim());
    const stmts: InStatement[] = [{ sql: "INSERT OR IGNORE INTO meta (key, value) VALUES ('calendar_import_2027', ?)", args: [new Date().toISOString()] }];
    if (empty) {
      const next: Record<string, unknown> = { ...stored, year: "2027" };
      CALENDAR_2027.forEach((text, i) => (next[`m${i + 1}`] = text));
      stmts.push({
        sql: `INSERT INTO settings (key, value) VALUES ('calendario', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
        args: [JSON.stringify(next)],
      });
    }
    await c.batch(stmts, "write");
  }

  // Materiais cadastrados pelo código, uma única vez. O PDF não fica no repositório: é enviado pelo painel.
  for (const m of MATERIAL_IMPORTS) {
    const done = await c.execute({ sql: "SELECT value FROM meta WHERE key = ?", args: [m.key] });
    if (done.rows.length) continue;
    await c.batch(
      [
        {
          sql: "INSERT OR IGNORE INTO materials (slug, title, data, position, active) VALUES (?, ?, ?, ?, 1)",
          args: [m.slug, m.title, JSON.stringify({ ...m.data, file: "" }), m.position],
        },
        { sql: "INSERT OR IGNORE INTO meta (key, value) VALUES (?, ?)", args: [m.key, new Date().toISOString()] },
      ],
      "write",
    );
  }

  // Primeiro administrador, a partir das variáveis de ambiente (somente se não houver usuários).
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const count = await c.execute("SELECT COUNT(*) AS n FROM users");
    if (Number(count.rows[0].n) === 0) {
      if (password.length < 10) {
        console.warn("[admin] ADMIN_PASSWORD precisa ter pelo menos 10 caracteres. Usuário não criado.");
      } else {
        const hash = await bcrypt.hash(password, 12);
        await c.execute({
          sql: "INSERT OR IGNORE INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')",
          args: [email, "Administrador", hash],
        });
      }
    }
  }

  // Redefinição de senha pela hospedagem: defina ADMIN_EMAIL e ADMIN_RESET_PASSWORD, entre no painel e apague a variável.
  // Cada valor é aplicado uma única vez, então a senha trocada depois no painel não é sobrescrita em reinícios.
  const reset = process.env.ADMIN_RESET_PASSWORD;
  if (email && reset) {
    if (reset.length < 10) {
      console.warn("[admin] ADMIN_RESET_PASSWORD precisa ter pelo menos 10 caracteres. Senha não alterada.");
    } else {
      const mark = createHash("sha256").update(`${email.toLowerCase()}:${reset}`).digest("hex");
      const applied = await c.execute("SELECT value FROM meta WHERE key = 'admin_reset_applied'");
      if (String(applied.rows[0]?.value ?? "") !== mark) {
        const hash = await bcrypt.hash(reset, 12);
        await c.batch(
          [
            {
              sql: `INSERT INTO users (email, name, password_hash, role) VALUES (?, 'Administrador', ?, 'admin')
                    ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash, role = 'admin', session_version = session_version + 1`,
              args: [email, hash],
            },
            { sql: "INSERT OR REPLACE INTO meta (key, value) VALUES ('admin_reset_applied', ?)", args: [mark] },
          ],
          "write",
        );
        console.warn(`[admin] Senha de ${email} redefinida por ADMIN_RESET_PASSWORD. Remova a variável da hospedagem.`);
      }
    }
  }
}

/** Retorna o cliente do banco já migrado e com o conteúdo inicial. */
export async function db(): Promise<Client> {
  const c = client();
  if (!g.__bfReady) {
    g.__bfReady = migrateAndSeed(c).catch((err) => {
      g.__bfReady = undefined;
      throw err;
    });
  }
  await g.__bfReady;
  return c;
}

export function isRemoteDb() {
  return !resolveUrl().startsWith("file:");
}
