import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function MyAuctionsPage() {
  return (
    <ProtectedRoute>
      <p className="eyebrow">YOUR SELLER SPACE</p>
      <h1>My auctions</h1>
      <p className="muted">Your listings will appear here once the API is connected.</p>
    </ProtectedRoute>
  );
}
