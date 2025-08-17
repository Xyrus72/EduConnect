
const subjects = [
	"Mathematics", "English", "Physics", "Chemistry", "Biology",
	"History", "Geography", "ICT", "Bangla", "Economics"
];

const photos = [
	"/file.svg", "/globe.svg", "/vercel.svg", "/window.svg", "/next.svg"
];

const teachers = Array.from({ length: 100 }, (_, idx) => ({
	name: `Teacher ${idx + 1}`,
	subject: subjects[idx % subjects.length],
	photo: photos[idx % photos.length]
}));

export default function Teachers() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-[1800px] mx-auto flex flex-col items-center justify-center py-16 px-1 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>Meet Our Teachers</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Our dedicated and qualified teaching staff inspire excellence every day.
					</p>
					  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
						{teachers.map((teacher, idx) => (
							<div key={idx} className="bg-[#a3b18a]/10 rounded-xl p-6 shadow flex flex-col items-center hover:scale-105 transition-transform duration-300">
								<img src={teacher.photo} alt={teacher.name} className="w-20 h-20 mb-4 rounded-full shadow-lg border-2 border-[#588157] object-cover bg-white" />
								<h2 className="text-xl font-bold text-[#344e41] mb-1">{teacher.name}</h2>
								<span className="text-base text-[#588157] font-semibold mb-2">{teacher.subject}</span>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
