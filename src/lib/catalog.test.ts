import { describe, expect, it } from "vitest";
import { catalogHref } from "./catalog";

describe("catalogHref", () => {
  it("sin filtros devuelve /productos sin query string", () => {
    expect(catalogHref({})).toBe("/productos");
  });

  it("omite los valores por defecto: página 1 y orden vacío", () => {
    expect(catalogHref({ pagina: 1, orden: "" })).toBe("/productos");
  });

  it("arma q, cat, orden y pagina en ese orden y codifica la búsqueda", () => {
    expect(
      catalogHref({ q: "audífonos bt", cat: "audio", orden: "precio-desc", pagina: 3 }),
    ).toBe("/productos?q=aud%C3%ADfonos+bt&cat=audio&orden=precio-desc&pagina=3");
  });
});
