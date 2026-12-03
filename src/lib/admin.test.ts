import { describe, expect, it } from "vitest";
import { isAdminEmail } from "./admin";

const LISTA = "admin@example.com, jefa@example.org";

describe("isAdminEmail", () => {
  it("acepta un correo que está en la lista (sin importar espacios ni mayúsculas)", () => {
    expect(isAdminEmail("jefa@example.org", LISTA)).toBe(true);
    expect(isAdminEmail("  Admin@Example.com ", LISTA)).toBe(true);
  });

  it("rechaza un correo que no está en la lista", () => {
    expect(isAdminEmail("cliente@example.com", LISTA)).toBe(false);
  });

  it("con la variable vacía o ausente nadie es administrador", () => {
    expect(isAdminEmail("admin@example.com", "")).toBe(false);
    expect(isAdminEmail("admin@example.com", " , ")).toBe(false);
    expect(isAdminEmail("admin@example.com", undefined)).toBe(false);
  });
});
