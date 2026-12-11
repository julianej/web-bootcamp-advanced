import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="moderator">
      <p className="eyebrow">MODERATION</p>
      <h1>Admin</h1>
      <p className="muted">Moderator tools will appear here. Backend role checks are still required for every protected API action.</p>
    </ProtectedRoute>
  );
}
