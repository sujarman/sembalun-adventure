
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Review = {
  id: number;
  guest_name: string;
  country: string;
  rating: number;
  review: string;
  created_at: string;
};

export default function GuestReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadReviews() {
    const { data, error } = await supabase
      .from("guest_reviews")
      .select("id, guest_name, country, rating, review, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setReviews(data as Review[]);
    }
  }

  useEffect(() => {
    loadReviews();
  }, []);

  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase
      .from("guest_reviews")
      .insert({
        guest_name: name.trim(),
        country: country.trim(),
        rating: Number(rating),
        review: review.trim(),
        status: "pending",
      });

    if (error) {
  console.error("Pesan:", error.message);
  console.error("Kode:", error.code);
  console.error("Detail:", error.details);
  console.error("Petunjuk:", error.hint);

  setMessage(error.message || "Gagal mengirim ulasan.");
} else {
      setMessage("Thank you! Your review has been submitted for approval.");
      setName("");
      setCountry("");
      setRating("5");
      setReview("");
    }

    setLoading(false);
  }

  return (
    <section className="guest-reviews" id="reviews">
      <div className="reviews-heading">
        <h2>Guest Reviews</h2>
        <p>Share your experience with Sembalun Adventure.</p>
      </div>

      <div className="review-form">
        <h3>Write a Review</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            minLength={2}
            maxLength={80}
            required
          />

          <input
            type="text"
            placeholder="Your country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            minLength={2}
            maxLength={60}
            required
          />

          <label htmlFor="review-rating">Your rating</label>
          <select
            id="review-rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">★★★★★ - Excellent</option>
            <option value="4">★★★★ - Very Good</option>
            <option value="3">★★★ - Good</option>
            <option value="2">★★ - Fair</option>
            <option value="1">★ - Poor</option>
          </select>

          <textarea
            placeholder="Tell us about your experience..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            minLength={10}
            maxLength={2000}
            rows={5}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>

        {message && <p className="review-message">{message}</p>}
      </div>

      <div className="reviews-list">
        {reviews.map((item) => (
          <article className="review-card" key={item.id}>
            <h3>{item.guest_name} – {item.country}</h3>
            <p className="review-stars">
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </p>
            <p>{item.review}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
