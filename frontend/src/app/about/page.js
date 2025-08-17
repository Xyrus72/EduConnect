export default function About() {
			return (
				<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
					<div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{background: "url('/army_pattern.png') repeat"}} />
					<section className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
						<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
							<h1 className="text-5xl font-extrabold mb-6 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>About Our School</h1>
							<p className="text-xl text-[#588157] font-semibold mb-6 animate-fadeIn">
								Welcome to our school! We are dedicated to empowering education and inspiring excellence.<br />
								Our mission is to nurture students with strong values, creativity, and leadership skills in a vibrant learning environment.
							</p>
							<div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center animate-popIn">
								<span className="inline-block bg-[#a3b18a]/20 text-[#344e41] px-6 py-3 rounded-full font-bold shadow">Mission: Excellence in Education</span>
								<span className="inline-block bg-[#588157]/20 text-[#344e41] px-6 py-3 rounded-full font-bold shadow">Vision: Empowering Future Leaders</span>
								<span className="inline-block bg-[#3a5a40]/20 text-[#344e41] px-6 py-3 rounded-full font-bold shadow">Values: Integrity, Creativity, Respect</span>
							</div>
							<hr className="my-10 border-[#a3b18a]/30" />
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
								<div className="bg-[#a3b18a]/10 rounded-xl p-6 shadow flex flex-col items-center hover:scale-105 transition-transform duration-300">
									<img src="/globe.svg" alt="Global" className="w-16 h-16 mb-3 animate-popIn" />
									<h3 className="text-xl font-bold text-[#344e41] mb-2">Global Perspective</h3>
									<p className="text-base text-[#588157]">We prepare students to thrive in a global society, embracing diversity and innovation.</p>
								</div>
								<div className="bg-[#588157]/10 rounded-xl p-6 shadow flex flex-col items-center hover:scale-105 transition-transform duration-300">
									<img src="/vercel.svg" alt="Tech" className="w-16 h-16 mb-3 animate-popIn" />
									<h3 className="text-xl font-bold text-[#344e41] mb-2">Modern Facilities</h3>
									<p className="text-base text-[#588157]">Our campus features state-of-the-art labs, digital classrooms, and creative spaces.</p>
								</div>
							</div>
							<div className="mt-12">
								<span className="inline-block bg-gradient-to-r from-[#344e41] to-[#588157] text-white px-8 py-4 rounded-full font-bold shadow-xl animate-fadeIn text-2xl">Join us and shape your future!</span>
							</div>
						</div>
					</section>
				</main>
			);
}
