"use client";

import { useState } from "react";
import GuestReviews from "./components/GuestReviews";
const destinations = [
  {
    name: "Mount Rinjani",
    category: "Mountain Trekking",
    description: "Explore the beauty of Mount Rinjani and its spectacular landscapes.",
    image: "/images/mount-rinjani.jpg",
  },
  {
    name: "Pergasingan Hill",
    category: "Hiking",
    description: "Enjoy breathtaking views of Sembalun valley from above.",
    image: "/images/pergasingan-hill.jpg",
  },
  {
    name: "Anak Dara Hill",
    category: "Hiking",
    description: "Discover beautiful hills and panoramic views around Sembalun.",
    image: "/images/anak-dara-hill.jpg",
  },
  {
    name: "Nanggi Hill",
    category: "Hiking",
    description: "Experience a memorable outdoor adventure in Sembalun.",
    image: "/images/nanggi-hill.jpg",
  },
  {
    name: "Amben Hill",
    category: "Nature",
    description: "Explore the peaceful natural scenery of Sembalun.",
    image: "/images/amben-hill.jpg",
  },
  {
    name: "Batu Nunggang Hill",
    category: "Nature",
    description: "Discover another beautiful destination in Sembalun.",
    image: "/images/batu-nunggang-hill.jpg",
  },
  {
    name: "Sembalun Village Tour",
    category: "Cultural Experience",
    description: "Discover local culture, village life, and the beauty of Sembalun.",
    image: "/images/sembalun-village.jpg",
  },
];

export default function Home() {
  const [showBooking, setShowBooking] = useState(false);
  const [language, setLanguage] = useState("en");

  return (
    <main>
      <nav className="navbar">
        <h2>SEMBA​LUN ADVENTURE</h2>
        <div>
          <a href="#home">{language === "en" ? "Home" : "Beranda"}</a>
          <a href="#destinations">
  {language === "en" ? "Destinations" : "Destinasi"}
</a>
          <a href="#about">
  {language === "en" ? "About" : "Tentang Kami"}
</a>
          <a href="#contact">
  {language === "en" ? "Contact" : "Kontak"}
</a>
<a href="/gallery">
  Gallery
</a>
          <button
  className="nav-button"
  onClick={() => setShowBooking(true)}
>
  {language === "en" ? "Book Now" : "Pesan Sekarang"}
</button>

<button
  className="language-button"
  onClick={() => setLanguage(language === "en" ? "id" : "en")}
>
  {language === "en" ? "🇮🇩 ID" : "🇬🇧 EN"}
</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p>
  {language === "en"
    ? "DISCOVER THE BEAUTY OF LOMBOK"
    : "JELAJAHI KEINDAHAN LOMBOK"}
</p>
          <h1>
  {language === "en"
    ? "Your Adventure Begins in Sembalun"
    : "Petualanganmu Dimulai di Sembalun"}
</h1>
          <p>
            {language === "en"
  ? "Explore mountains, hills, and unforgettable experiences with Sembalun Adventure."
  : "Jelajahi gunung, perbukitan, dan pengalaman tak terlupakan bersama Sembalun Adventure."}
          </p>
          <a className="hero-button" href="#destinations">
            {language === "en" ? "Explore Destinations" : "Jelajahi Destinasi"}
          </a>
        </div>
      </section>

      <section className="destinations" id="destinations">
        <div className="section-heading">
          <p>
  {language === "en" ? "EXPLORE WITH US" : "JELAJAHI BERSAMA KAMI"}
</p>

<h2>
  {language === "en" ? "Our Destinations" : "Destinasi Kami"}
</h2>
          <span>
            {language === "en"
  ? "Discover the most beautiful places in Sembalun, Lombok."
  : "Temukan tempat-tempat terindah di Sembalun, Lombok."}
          </span>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <article className="destination-card" key={destination.name}>
              <img
                src={destination.image}
                alt={destination.name}
              />
              <div className="destination-info">
                <small>
  {language === "en"
    ? destination.category
    : destination.category === "Mountain Trekking"
    ? "Pendakian Gunung"
    : destination.category === "Hiking"
    ? "Pendakian Bukit"
    : destination.category === "Nature"
    ? "Wisata Alam"
    : "Pengalaman Budaya"}
</small>
                <h3>{destination.name}</h3>
                <p>
  {language === "en"
    ? destination.description
    : destination.name === "Mount Rinjani"
    ? "Jelajahi keindahan Gunung Rinjani dan panorama alamnya yang menakjubkan."
    : destination.name === "Pergasingan Hill"
    ? "Nikmati pemandangan Lembah Sembalun yang menakjubkan dari ketinggian."
    : destination.name === "Anak Dara Hill"
    ? "Temukan keindahan perbukitan dan panorama alam Sembalun."
    : destination.name === "Nanggi Hill"
    ? "Nikmati pengalaman petualangan alam yang berkesan di Sembalun."
    : destination.name === "Amben Hill"
    ? "Jelajahi suasana alam Sembalun yang tenang dan indah."
    : destination.name === "Batu Nunggang Hill"
    ? "Temukan destinasi alam lain yang indah di Sembalun."
    : "Jelajahi budaya lokal, kehidupan desa, dan keindahan Sembalun."}
</p>
                <p className="price">
  {language === "en" ? "Price: Coming Soon" : "Harga: Segera Hadir"}
</p>
                




<a
  href={
    destination.name === "Mount Rinjani"
      ? "/mount-rinjani"
      : destination.name === "Pergasingan Hill"
      ? "/pergasingan-hill"
      : destination.name === "Anak Dara Hill"
      ? "/anak-dara-hill"
      : destination.name === "Nanggi Hill"
      ? "/nanggi-hill"
      : destination.name === "Amben Hill"
      ? "/amben-hill"
      : destination.name === "Batu Nunggang Hill"
      ? "/batu-nunggang-hill"
      : destination.name === "Sembalun Village Tour"
      ? "/sembalun-village-tour"
      : "#contact"
  }
>
    {language === "en" ? "View Details →" : "Lihat Detail →"}
</a>





              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
  <p>
    {language === "en" ? "LOCAL EXPERIENCE" : "PENGALAMAN LOKAL"}
  </p>

  <h2>
    {language === "en"
      ? "Explore Sembalun with Local Guides"
      : "Jelajahi Sembalun Bersama Pemandu Lokal"}
  </h2>

  <span>
    {language === "en"
      ? "Discover the nature and culture of Sembalun with Sembalun Adventure."
      : "Temukan keindahan alam dan budaya Sembalun bersama Sembalun Adventure."}
  </span>
</section>
      <GuestReviews />
      <footer id="contact">
  <h2>SEMBALUN ADVENTURE</h2>
  <p>
  {language === "en"
    ? "Your journey, our local experience."
    : "Perjalanan Anda, pengalaman lokal bersama kami."}
</p>

  <h3>
  {language === "en" ? "Book Your Adventure" : "Pesan Petualangan Anda"}
</h3>

<p>
  {language === "en"
    ? "Choose your preferred WhatsApp contact:"
    : "Pilih kontak WhatsApp yang ingin Anda hubungi:"}
</p>

  <p>
    <a
      href="https://wa.me/6281999648674"
      target="_blank"
      rel="noopener noreferrer"
    >
      WhatsApp 1
    </a>
  </p>

  <p>
    <a
      href="https://wa.me/6287743313561"
      target="_blank"
      rel="noopener noreferrer"
    >
      WhatsApp 2
    </a>
  </p>

<p className="instagram-link">
  <a
    href="https://www.instagram.com/sembalun_local_guide_17/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Follow Sembalun Adventure on Instagram"
  >
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
    Instagram
  </a>
</p>

  <p>© 2026 Sembalun Adventure. All rights reserved.</p>
</footer>

{showBooking && (
        <div className="booking-overlay">
          <div className="booking-modal">
            <button
              className="booking-close"
              onClick={() => setShowBooking(false)}
            >
              ×
            </button>

            <h2>Book Your Adventure</h2>
            <p>Choose your preferred WhatsApp contact.</p>

            <a
              href="https://wa.me/6281999648674"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp 1
            </a>

            <a
              href="https://wa.me/6287743313561"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp 2
            </a>
          </div>
        </div>
      )}
    </main>
  );
}
