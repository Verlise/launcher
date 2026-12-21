import { ROUTES, type RouteId } from "../types"

export const routeFromPath = (path: string): RouteId => {
  const normalized = path.replace(/\/+$/, "") || "/"
  const match = ROUTES.find((route) => route.path === normalized)
  return match?.id ?? "home"
}

export const pathFromRoute = (id: RouteId): string => {
  return ROUTES.find((route) => route.id === id)?.path ?? "/"
}
