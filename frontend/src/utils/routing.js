export function getDashboardPath(role) {
  if (role === 'technician') return '/technician/dashboard'
  if (role === 'admin') return '/admin/dashboard'
  return '/dashboard'
}
