
export default function Contact() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>Contact Us</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Contact us for inquiries, support, or feedback. We're here to help!
					</p>
					<form className="flex flex-col gap-4 items-center mt-6">
						<input type="text" placeholder="Your Name" className="w-full max-w-md px-4 py-2 rounded border border-[#a3b18a]/30 focus:outline-none focus:ring-2 focus:ring-[#588157]" />
						<input type="email" placeholder="Your Email" className="w-full max-w-md px-4 py-2 rounded border border-[#a3b18a]/30 focus:outline-none focus:ring-2 focus:ring-[#588157]" />
						<textarea placeholder="Your Message" rows={4} className="w-full max-w-md px-4 py-2 rounded border border-[#a3b18a]/30 focus:outline-none focus:ring-2 focus:ring-[#588157]" />
						<button type="submit" className="bg-[#344e41] text-white px-6 py-2 rounded-full font-bold shadow hover:bg-[#588157] transition">Send Message</button>
					</form>
				</div>
			</section>
		</main>
	);
}
