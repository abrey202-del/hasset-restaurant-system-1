export type StaffRole = "owner" | "cashier" | "kitchen" | "bar";

export const ROLE_ACCESS: Record<StaffRole, string[]> = {
  owner: [
    "/admin",
    "/cashier",
    "/kitchen",
    "/bar",
    "/owner",
    "/analytics",
    "/inventory",
    "/menu-management",
  ],
  cashier: ["/cashier", "/admin", "/kitchen", "/bar", "/inventory", "/analytics", "/menu-management"],
  kitchen: ["/kitchen", "/admin", "/bar", "/cashier"],
  bar: ["/bar", "/admin", "/kitchen", "/cashier"],
};

export function roleCanAccess(role: StaffRole | undefined, path: string): boolean {
  if (!role) return false;
  const allowed = ROLE_ACCESS[role];
  if (!allowed) return false;
  return allowed.some((p) => path === p || path.startsWith(p + "/"));
}
