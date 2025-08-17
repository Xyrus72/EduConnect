
"use client";
import React, { useEffect, useState } from "react";

// Example logo, replace with Adamjee logo file in /public
const logoUrl = "/logo.svg";

export default function Home() {
  // Fade-in animation for main content
  const [fade, setFade] = useState(false);
  useEffect(() => {
    setFade(true);
  }, []);

  // Scroll-to-top button
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
  <div className="font-sans min-h-screen m-0 transition-all relative overflow-hidden bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a]">
      {/* Subtle background pattern */}
  <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none z-0" style={{background: "url('/army_pattern.png') repeat"}} />
      {/* Top Bar */}
  <div className="py-4 flex justify-end items-center w-full">
  <a href="/login" className="bg-white text-[#344e41] rounded-lg px-5 py-2 font-bold shadow transition hover:bg-[#344e41] hover:text-white hover:scale-105 mr-8">Login</a>
  </div>

      {/* Header with fade-in animation */}
  <header className={`bg-white/90 text-[#344e41] py-10 pt-10 text-center shadow-2xl rounded-[2rem] mt-8 mx-6 backdrop-blur-lg z-10 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'} transition-all duration-1000` }>
  <img src={logoUrl} alt="Adamjee Logo" className="w-[110px] h-[110px] mb-4 rounded-full shadow-lg border-4 border-[#a3b18a] inline-block" />
  <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide m-0 drop-shadow text-[#344e41]" style={{textShadow: '0 2px 8px #a3b18a88'}}> School</h1>
  <p className="text-lg md:text-xl font-bold mt-4 text-[#588157] drop-shadow">Empowering Education, Inspiring Excellence</p>
  <img src="/bangladesh_army_logo.png" alt="Bangladesh Army Logo" className="w-[60px] h-[60px] mt-3 rounded-full shadow" />
      </header>

      {/* Sticky Navigation */}
  <nav className="sticky top-0 z-10 flex flex-wrap justify-center gap-4 bg-[#588157]/95 text-white py-4 font-bold text-base rounded-2xl mt-8 mx-6 shadow-xl backdrop-blur-md">
        {[
          { href: "/about", label: "About" },
          { href: "/teachers", label: "Teachers" },
          { href: "/notices", label: "Notices" },
          { href: "/exams", label: "Exams" },
          { href: "/gallery", label: "Gallery" },
          { href: "/download", label: "Download Center" },
          { href: "/contact", label: "Contact" },
        ].map((nav) => (
          <a
            key={nav.label}
            href={nav.href}
            className="text-white no-underline px-4 py-2 rounded-lg font-semibold transition hover:bg-[#a3b18a] hover:text-[#344e41] hover:scale-105 mx-1"
          >
            {nav.label}
          </a>
        ))}
        <a href="/language" className="bg-white text-[#344e41] rounded-lg px-5 py-2 font-bold ml-3 shadow transition hover:bg-[#344e41] hover:text-white hover:scale-105">বাংলা / English</a>
      </nav>

      {/* Notice Board with animation */}
      <section
        style={{
          background: "rgba(163,177,138,0.85)",
          padding: "16px 0",
          textAlign: "center",
          margin: "0 16px",
          borderRadius: 16,
          fontWeight: 600,
          color: "#344e41",
          fontSize: "1.08rem",
          marginBottom: 24,
          boxShadow: "0 4px 24px #344e4122",
          animation: "fadeIn 1.2s",
          backdropFilter: "blur(4px)",
        }}
      >
        <marquee behavior="scroll" direction="left" scrollamount="5" style={{ width: "100%" }}>
          Notice: Admission Open for 2025 | Annual Sports Day Announced | New Curriculum Released
        </marquee>
      </section>

      {/* Principal & Chairman's Message */}
      <section style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, margin: "16px 0" }}>
        <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px #2563eb22", padding: 18, minWidth: 220, flex: "1 1 220px", margin: "8px 0", textAlign: "center", transition: "box-shadow 0.3s" }}>
          <h3 style={{ color: "#2563eb", fontSize: "1.1rem", marginBottom: 8 }}>Principal's Message</h3>
          <p style={{ color: "#374151", fontSize: "0.95rem" }}>Welcome to   Public School. We are committed to providing quality education and a safe environment for all students.</p>
        </div>
        <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px #2563eb22", padding: 18, minWidth: 220, flex: "1 1 220px", margin: "8px 0", textAlign: "center", transition: "box-shadow 0.3s" }}>
          <h3 style={{ color: "#2563eb", fontSize: "1.1rem", marginBottom: 8 }}>Chairman's Message</h3>
          <p style={{ color: "#374151", fontSize: "0.95rem" }}>Our mission is to inspire excellence and foster a love of learning in every child at At Public School.</p>
        </div>
      </section>

      {/* Quick Links with animated icons */}
      <section style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, margin: "16px 0" }}>
        {[
          { title: "Exam Results", desc: "Check your latest exam results.", icon: "📊" },
          { title: "Downloads", desc: "Get forms, syllabus, and more.", icon: "📥" },
          { title: "Gallery", desc: "Photos and videos from campus.", icon: "🖼️" },
          { title: "Teachers", desc: "Meet our qualified staff.", icon: "👩‍🏫" },
          { title: "Contact", desc: "Reach out to us.", icon: "☎️" },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              background: "#fff",
              borderRadius: 10,
              boxShadow: "0 2px 8px #2563eb22",
              padding: 18,
              minWidth: 180,
              flex: "1 1 180px",
              margin: "8px 0",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 4px 16px #2563eb44";
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 2px 8px #2563eb22";
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: 8, transition: "transform 0.3s" }}>{item.icon}</div>
            <h3 style={{ color: "#2563eb", fontSize: "1.1rem", marginBottom: 8 }}>{item.title}</h3>
            <p style={{ color: "#374151", fontSize: "0.95rem" }}>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Gallery Section */}
      <section style={{ background: "#fff", borderRadius: 8, margin: "16px 8px", padding: "16px 0", textAlign: "center", boxShadow: "0 2px 8px #2563eb22" }}>
        <h3 style={{ color: "#2563eb", marginBottom: 12, fontWeight: 600 }}>Photo & Video Gallery</h3>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
          <img src="/globe.svg" alt="Gallery" style={{ width: 120, borderRadius: 8, boxShadow: "0 2px 8px #2563eb22" }} />
          <img src="/vercel.svg" alt="Gallery" style={{ width: 120, borderRadius: 8, boxShadow: "0 2px 8px #2563eb22" }} />
          <img src="/window.svg" alt="Gallery" style={{ width: 120, borderRadius: 8, boxShadow: "0 2px 8px #2563eb22" }} />
          {/* YouTube video thumbnails */}
          <a href="https://www.youtube.com/watch?v=NlT25Jld7Z0" target="_blank" rel="noopener noreferrer">
            <img src="https://img.youtube.com/vi/NlT25Jld7Z0/0.jpg" alt="YouTube Video" style={{ width: 120, borderRadius: 8, boxShadow: "0 2px 8px #2563eb22" }} />
          </a>
          <a href="https://www.youtube.com/watch?v=RHa2V_MrZS0" target="_blank" rel="noopener noreferrer">
            <img src="https://img.youtube.com/vi/RHa2V_MrZS0/0.jpg" alt="YouTube Video" style={{ width: 120, borderRadius: 8, boxShadow: "0 2px 8px #2563eb22" }} />
          </a>
        </div>
      </section>

      {/* News & Events Section */}
      <section style={{ background: "rgba(255,255,255,0.85)", borderRadius: 16, margin: "24px 16px", padding: "20px 0", textAlign: "center", boxShadow: "0 4px 24px #344e4122", backdropFilter: "blur(4px)" }}>
        <h3 style={{ color: "#344e41", marginBottom: 16, fontWeight: 700, fontSize: "1.3rem" }}>News & Events</h3>
        <ul style={{ listStyle: "none", padding: 0, color: "#374151", fontSize: "1.08rem", margin: 0, textAlign: "left", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
          <li style={{ marginBottom: 12 }}><strong>15 Aug 2025:</strong> Independence Day Celebration held with parade and cultural program.</li>
          <li style={{ marginBottom: 12 }}><strong>5 Sep 2025:</strong> Annual Sports Day announced. Registration open for all students.</li>
          <li style={{ marginBottom: 12 }}><strong>1 Aug 2025:</strong> New science lab inaugurated by Principal.</li>
          <li style={{ marginBottom: 12 }}><strong>28 Jul 2025:</strong> Adamjee team wins Inter-School Debate Competition.</li>
        </ul>
      </section>

      {/* Facebook Live Feed */}
      <section style={{ textAlign: "center", margin: "16px 8px" }}>
        <h3 style={{ color: "#2563eb", marginBottom: 12, fontWeight: 600 }}>Facebook Page Live Feed</h3>
        <iframe
          title="Facebook Live Feed"
          src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/adamjeecantonmentpublicschool&tabs=timeline&width=350&height=220"
          width="350"
          height="220"
          style={{ border: "none", overflow: "hidden", borderRadius: 8, maxWidth: "100%" }}
          scrolling="no"
          frameBorder="0"
          allowFullScreen={true}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        ></iframe>
      </section>


      {/* Scroll to Top Button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed",
            right: 24,
            bottom: 24,
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: 48,
            height: 48,
            fontSize: "1.5rem",
            boxShadow: "0 2px 8px #2563eb44",
            cursor: "pointer",
            zIndex: 100,
            transition: "background 0.2s",
          }}
          title="Scroll to top"
        >
          ↑
        </button>
      )}

      {/* Footer */}
  <footer style={{ background: "rgba(52,78,65,0.95)", color: "#fff", textAlign: "center", padding: "18px 0", marginTop: 32, borderRadius: 16, margin: "0 16px", fontWeight: 600, fontSize: "1.08rem", boxShadow: "0 4px 24px #344e4144" }}>
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()}   Public School. All rights reserved. | , Dhaka
        </p>
      </footer>
    </div>
  );
}