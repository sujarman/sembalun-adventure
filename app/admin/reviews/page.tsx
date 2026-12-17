
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Review = {
  id: number;
  guest_name: string;
  country: string;
  rating: number;
  review: string;
  status: string;
  created_at: string;
};

const ADMIN_ID = "0d02a86b-5287-41e3-a466-9aef615c5dc1";

export default function AdminReviews() {
  const router = useRouter();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadReviews() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user || user.id !== ADMIN_ID) {
      await supabase.auth.signOut();
      router.replace("/admin");
      return;
    }

    const { data, error } = await supabase
      .from("guest_reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setReviews(data as Review[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function updateStatus(id: number, status: string) {
    setMessage("");

    const { error } = await supabase
      .from("guest_reviews")
      .update({ status })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Review status updated successfully.");
    await loadReviews();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin");
  }

  if (loading) {
    return <main style={{ padding: "40px" }}>Loading reviews...</main>;
  }

  return (
    <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <h1>Guest Reviews Dashboard</h1>
      <p>Sembalun Adventure Admin</p>

      <button onClick={handleLogout}>Logout</button>

      {message && <p>{message}</p>}

      {reviews.length === 0 ? (
        <p>No reviews found.</p>
      ) : (
        reviews.map((item) => (
          <article
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginTop: "20px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.guest_name} – {item.country}</h3>
            <p>{"★".repeat(item.rating)}</p>
            <p>{item.review}</p>
            <p>Status: <strong>{item.status}</strong></p>

            {item.status === "pending" && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => updateStatus(item.id, "approved")}>
                  Approve
                </button>

                <button onClick={() => updateStatus(item.id, "rejected")}>
                  Reject
                </button>
              </div>
            )}
          </article>
        ))
      )}
    </main>
  );
}
