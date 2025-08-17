
const galleryItems = [
	{ src: "/globe.svg", alt: "Event 1" },
	{ src: "/vercel.svg", alt: "Event 2" },
	{ src: "/window.svg", alt: "Event 3" },
	{ src: "/file.svg", alt: "Event 4" },
	{ src: "/next.svg", alt: "Event 5" },
	{ src: "/globe.svg", alt: "Event 6" },
	{ src: "/vercel.svg", alt: "Event 7" },
	{ src: "/window.svg", alt: "Event 8" },
	{ src: "/file.svg", alt: "Event 9" },
	{ src: "/next.svg", alt: "Event 10" },
];

export default function Gallery() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>Photo & Video Gallery</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Explore photos and videos from our campus events and activities.
					</p>
					<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mt-6">
						{galleryItems.map((item, idx) => (
							<div key={idx} className="bg-[#a3b18a]/10 rounded-xl p-4 shadow flex flex-col items-center hover:scale-105 transition-transform duration-300 animate-popIn">
								<img src={item.src} alt={item.alt} className="w-32 h-32 mb-2 rounded-lg shadow-lg object-cover bg-white" />
								<span className="text-base text-[#344e41] font-semibold">{item.alt}</span>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
