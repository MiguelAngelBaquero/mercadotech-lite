// Borra la base local. Se vuelve a crear con los 12 productos de ejemplo
// la próxima vez que arranque la app.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data");
for (const f of ["mercadotech.db", "mercadotech.db-wal", "mercadotech.db-shm"]) {
  fs.rmSync(path.join(dir, f), { force: true });
}
console.log("Base de datos borrada. Se recreará con los datos de ejemplo al iniciar la app.");
