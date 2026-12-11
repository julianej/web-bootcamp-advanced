import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function MyBidsPage() {
  return (
    <ProtectedRoute>
      <p className="eyebrow">YOUR ACTIVITY</p>
      <h1>My bids</h1>
      <p className="muted">Your submitted bids will appear here once the API is connected.</p>
    </ProtectedRoute>
  );
}
