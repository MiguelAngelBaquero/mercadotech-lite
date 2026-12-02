"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createUser,
  endSession,
  findUserByEmail,
  getCurrentUser,
  isAdmin,
  startSession,
  verifyPassword,
} from "@/lib/auth";
import { OrderError, placeOrder, type CartLine } from "@/lib/orders";
import { createProduct, deleteProduct } from "@/lib/products";
import { CATEGORIES } from "@/lib/format";
import { EMAIL_MAX_LENGTH, PASSWORD_MAX_LENGTH } from "@/lib/constants/auth";

export type FormState = {
  error?: string;
  ok?: boolean;
  orderId?: number;
  message?: string;
} | null;

function str(fd: FormData, key: string, max = 500): string {
  return String(fd.get(key) ?? "").trim().slice(0, max);
}

/** Solo permite volver a rutas internas (evita redirecciones a otros sitios). */
function safeNext(value: string): string {
  return value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---- Cuenta -----------------------------------------------------------------

export async function registerAction(_: FormState, fd: FormData): Promise<FormState> {
  const name = str(fd, "name", 80);
  const email = str(fd, "email", EMAIL_MAX_LENGTH).toLowerCase();
  const password = String(fd.get("password") ?? "");
  const next = safeNext(str(fd, "next"));

  if (name.length < 2) return { error: "Escribe tu nombre." };
  if (!EMAIL_RE.test(email)) return { error: "El correo no es válido." };
  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres." };
  if (password.length > PASSWORD_MAX_LENGTH) return { error: "La contraseña es demasiado larga." };
  if (findUserByEmail(email)) return { error: "Ya existe una cuenta con ese correo." };

  const userId = createUser(name, email, password);
  await startSession(userId);
  redirect(next);
}

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email", EMAIL_MAX_LENGTH).toLowerCase();
  const password = String(fd.get("password") ?? "").slice(0, PASSWORD_MAX_LENGTH);
  const next = safeNext(str(fd, "next"));

  const user = findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: "Correo o contraseña incorrectos." };
  }
  await startSession(user.id);
  redirect(next);
}

export async function logoutAction() {
  await endSession();
  redirect("/");
}

// ---- Compra -----------------------------------------------------------------

export async function checkoutAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Inicia sesión para terminar tu compra." };

  let lines: CartLine[];
  try {
    const raw = JSON.parse(String(fd.get("cart") ?? "[]"));
    if (!Array.isArray(raw)) throw new Error();
    lines = raw.map((l) => ({
      productId: Number(l.productId),
      quantity: Number(l.quantity),
    }));
    if (
      lines.some(
        (l) =>
          !Number.isInteger(l.productId) ||
          !Number.isInteger(l.quantity) ||
          l.quantity < 1 ||
          l.quantity > 99,
      )
    ) {
      throw new Error();
    }
  } catch {
    return { error: "No pudimos leer tu carrito. Recarga la página e inténtalo otra vez." };
  }

  const shipping = {
    name: str(fd, "ship_name", 100),
    phone: str(fd, "ship_phone", 20),
    address: str(fd, "ship_address", 200),
    city: str(fd, "ship_city", 60),
  };
  if (!shipping.name || !shipping.address || !shipping.city) {
    return { error: "Completa los datos de entrega." };
  }
  if (!/^[0-9+\s-]{6,20}$/.test(shipping.phone)) {
    return { error: "El teléfono no es válido." };
  }

  try {
    const orderId = placeOrder(user.id, lines, shipping);
    revalidatePath("/", "layout");
    return { ok: true, orderId };
  } catch (err) {
    if (err instanceof OrderError) return { error: err.message };
    throw err;
  }
}

// ---- Administración ---------------------------------------------------------

export async function createProductAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Inicia sesión para cargar productos." };
  if (!isAdmin(user)) return { error: "Solo un administrador puede cargar productos." };

  const name = str(fd, "name", 120);
  const brand = str(fd, "brand", 60);
  const category = str(fd, "category", 40);
  const description = str(fd, "description", 2000);
  const price = Number(str(fd, "price").replace(",", "."));
  const stock = Number(str(fd, "stock"));
  const imageUrl = str(fd, "image_url", 500) || null;
  const featured = fd.get("featured") === "on";

  if (!name || !brand || !description) return { error: "Completa nombre, marca y descripción." };
  if (!CATEGORIES.some((c) => c.id === category)) return { error: "Elige una categoría." };
  if (!Number.isFinite(price) || price <= 0 || price > 1_000_000) {
    return { error: "El precio debe ser un número mayor que 0." };
  }
  if (!Number.isInteger(stock) || stock < 0 || stock > 100_000) {
    return { error: "El stock debe ser un número entero de 0 en adelante." };
  }
  if (imageUrl && !/^(https?:\/\/|\/)/.test(imageUrl)) {
    return { error: "La imagen debe ser una URL que empiece con http(s):// o /." };
  }

  const product = createProduct({
    name,
    brand,
    category,
    description,
    priceCents: Math.round(price * 100),
    stock,
    imageUrl,
    featured,
  });
  revalidatePath("/", "layout");
  return { ok: true, message: `«${product.name}» se publicó en el catálogo.` };
}

export async function deleteProductAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Inicia sesión para borrar productos." };
  if (!isAdmin(user)) return { error: "Solo un administrador puede borrar productos." };

  const id = Number(fd.get("id"));
  if (!Number.isInteger(id) || id < 1) return { error: "Producto no válido." };

  const result = deleteProduct(id);
  if (result === "tiene-pedidos") {
    return { error: "No se puede borrar: ya aparece en pedidos. Deja su stock en 0 para retirarlo." };
  }
  if (result === "no-existe") return { error: "Ese producto ya no existe." };

  revalidatePath("/", "layout");
  return { ok: true };
}
