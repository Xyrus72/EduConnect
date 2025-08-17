
const notices = [
	{
		title: "Admission Open for 2025",
		date: "Aug 15, 2025",
		description: "Apply now for the new academic year. Limited seats available!"
	},
	{
		title: "Annual Sports Day Announced",
		date: "Sep 5, 2025",
		description: "Join us for a day of fun and competition. Registration open for all students."
	},
	{
		title: "New Curriculum Released",
		date: "Aug 1, 2025",
		description: "Check out the updated syllabus and resources for all classes."
	},
	{
		title: "Science Lab Inauguration",
		date: "Jul 28, 2025",
		description: "Our new science lab is now open for practical classes."
	},
	{
		title: "Debate Competition Winners",
		date: "Jul 20, 2025",
		description: "Congratulations to the Adamjee team for winning the Inter-School Debate Competition!"
	},
];

export default function Notices() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>School Notices</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Stay updated with the latest school notices and important announcements.
					</p>
					<div className="flex flex-col gap-6 mt-6">
						{notices.map((notice, idx) => (
							<div key={idx} className="bg-[#a3b18a]/10 rounded-xl p-6 shadow flex flex-col items-start hover:scale-105 transition-transform duration-300 animate-popIn">
								<div className="flex items-center gap-3 mb-2">
									<span className="bg-[#344e41] text-white px-3 py-1 rounded-full text-xs font-bold shadow">{notice.date}</span>
									<h2 className="text-xl font-bold text-[#344e41]">{notice.title}</h2>
								</div>
								<p className="text-base text-[#588157]">{notice.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
