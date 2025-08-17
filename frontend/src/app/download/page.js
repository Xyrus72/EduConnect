
const downloads = [
	{ name: "Admission Form", link: "#", type: "PDF" },
	{ name: "Syllabus 2025", link: "#", type: "PDF" },
	{ name: "Fee Structure", link: "#", type: "PDF" },
	{ name: "Holiday List", link: "#", type: "PDF" },
	{ name: "Exam Schedule", link: "#", type: "PDF" },
];

export default function DownloadCenter() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>Download Center</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Download forms, syllabus, and other important resources.
					</p>
					<div className="flex flex-col gap-6 mt-6">
						{downloads.map((item, idx) => (
							<a key={idx} href={item.link} className="bg-[#a3b18a]/10 rounded-xl p-6 shadow flex flex-col items-center hover:scale-105 transition-transform duration-300 animate-popIn border border-[#588157]/20">
								<span className="text-xl font-bold text-[#344e41] mb-1">{item.name}</span>
								<span className="text-base text-[#588157] font-semibold mb-2">{item.type} File</span>
								<span className="text-sm text-[#344e41] underline">Download</span>
							</a>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
