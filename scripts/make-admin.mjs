// Da el rol de administrador a una cuenta ya registrada.
// Uso: npm run db:admin -- correo@ejemplo.com
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!email) {
  console.error("Uso: npm run db:admin -- correo@ejemplo.com");
  process.exit(1);
}

const dbPath = path.join(process.cwd(), "data", "mercadotech.db");
if (!fs.existsSync(dbPath)) {
  console.error("No hay base todavía. Arranca la app y registra la cuenta primero.");
  process.exit(1);
}

const db = new DatabaseSync(dbPath);
const cols = db.prepare("PRAGMA table_info(users)").all();
if (!cols.some((c) => c.name === "role")) {
  console.error("La base no tiene la columna role. Arranca la app una vez para migrarla.");
  process.exit(1);
}

const { changes } = db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run(email);
if (Number(changes) === 0) {
  console.error(`No existe una cuenta con el correo ${email}.`);
  process.exit(1);
}
console.log(`${email} ahora es administrador.`);
