"use client";
import { useState } from "react";

const userTypes = ["Student", "Teacher", "Admin"];

export default function Register() {
  const [userType, setUserType] = useState("Student");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username,
          email,
          password,
          role: userType.toLowerCase()
        })
      });
      const result = await response.json();
      if (response.ok) {
        alert(result.message || "Registration successful!");
      } else {
        setError(result.message || "Registration failed.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 animate-fadeIn" style={{background: "radial-gradient(circle at 20% 40%, #a3b18a 0%, transparent 60%), radial-gradient(circle at 80% 60%, #344e41 0%, transparent 60%)"}} />
      <section className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center justify-center py-20 px-4 sm:px-8">
        <div className="bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl p-12 w-full text-center border border-[#a3b18a]/40 animate-popIn">
          <h1 className="text-5xl font-extrabold mb-6 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18acc'}}>Register</h1>
          <form className="flex flex-col gap-6 items-center mt-8" onSubmit={handleSubmit}>
            <select value={userType} onChange={e => setUserType(e.target.value)} className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#344e41] focus:outline-none focus:ring-2 focus:ring-[#588157] font-bold bg-white text-[#344e41] shadow mb-2">
              {userTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#344e41] focus:outline-none focus:ring-2 focus:ring-[#588157] bg-white text-[#344e41] shadow placeholder-[#588157]" />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#344e41] focus:outline-none focus:ring-2 focus:ring-[#588157] bg-white text-[#344e41] shadow placeholder-[#588157]" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#344e41] focus:outline-none focus:ring-2 focus:ring-[#588157] bg-white text-[#344e41] shadow placeholder-[#588157]" />
            <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#344e41] focus:outline-none focus:ring-2 focus:ring-[#588157] bg-white text-[#344e41] shadow placeholder-[#588157]" />
            {error && <div className="text-red-500 font-bold animate-fadeIn mb-2">{error}</div>}
            <button type="submit" className="bg-gradient-to-r from-[#344e41] to-[#588157] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all duration-300">Register</button>
          </form>
          <div className="mt-8">
            <a href="/login" className="text-[#588157] underline font-bold hover:text-[#344e41] transition">Already have an account? Login</a>
          </div>
        </div>
      </section>
    </main>
  );
}
