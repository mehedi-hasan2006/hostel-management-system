export function resolveRouteAccess({
  isAuthenticated = false,
  hasRequiredRole = false,
  isSessionExpired = false,
}) {
  if (isSessionExpired) return "session-expired";
  if (!isAuthenticated) return "unauthenticated";
  if (!hasRequiredRole) return "unauthorized";
  return "allowed";
}
