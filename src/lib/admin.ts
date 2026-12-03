/**
 * Un usuario es administrador si su correo está en ADMIN_EMAILS (correos
 * separados por coma). Sin la variable, o vacía, nadie lo es: falla cerrado.
 */
export function isAdminEmail(
  email: string | null | undefined,
  adminEmails: string | undefined = process.env.ADMIN_EMAILS,
): boolean {
  if (!email || !adminEmails) return false;
  const target = email.trim().toLowerCase();
  if (!target) return false;
  return adminEmails
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .some((e) => e !== "" && e === target);
}
