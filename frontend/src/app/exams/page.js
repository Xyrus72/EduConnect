
const exams = [
	{ title: "First Term Exam", date: "January 20, 2025", description: "Covers syllabus from January to mid-February." },
	{ title: "Class Test 1", date: "February 10, 2025", description: "Short test for all subjects." },
	{ title: "Second Term Exam", date: "March 15, 2025", description: "Covers syllabus from mid-February to March." },
	{ title: "Class Test 2", date: "April 5, 2025", description: "Short test for all subjects." },
	{ title: "Pre-Midterm Exam", date: "May 10, 2025", description: "Preparation for midterm exams." },
	{ title: "Midterm Exam", date: "June 1, 2025", description: "Midterm exams for all classes." },
	{ title: "Class Test 3", date: "July 5, 2025", description: "Short test for all subjects." },
	{ title: "Third Term Exam", date: "August 10, 2025", description: "Covers syllabus from July to August." },
	{ title: "Class Test 4", date: "September 5, 2025", description: "Short test for all subjects." },
	{ title: "Pre-Final Exam", date: "October 10, 2025", description: "Preparation for final exams." },
	{ title: "Final Exam", date: "November 15, 2025", description: "Final exams for the academic year." },
	{ title: "Practical Exams", date: "November 25, 2025", description: "Practical exams for science subjects." },
	{ title: "Class Test 5", date: "December 5, 2025", description: "Short test for all subjects." },
	{ title: "Result Publication", date: "December 20, 2025", description: "Results for final exams will be published." },
];

export default function Exams() {
	return (
		<main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3a5a40] via-[#588157] to-[#a3b18a] p-0 m-0 animate-fadeIn">
			<section className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-8">
				<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full text-center border border-[#a3b18a]/40 animate-popIn">
					<h1 className="text-5xl font-extrabold mb-8 text-[#344e41] drop-shadow animate-slideInUp" style={{textShadow: '0 2px 16px #a3b18a88'}}>Exams & Results</h1>
					<p className="text-xl text-[#588157] font-semibold mb-10 animate-fadeIn">
						Find exam schedules, results, and guidelines for students here.
					</p>
					<div className="flex flex-col gap-6 mt-6">
						{exams.map((exam, idx) => (
							<div key={idx} className="bg-[#a3b18a]/10 rounded-xl p-6 shadow flex flex-col items-start hover:scale-105 transition-transform duration-300 animate-popIn">
								<div className="flex items-center gap-3 mb-2">
									<span className="bg-[#344e41] text-white px-3 py-1 rounded-full text-xs font-bold shadow">{exam.date}</span>
									<h2 className="text-xl font-bold text-[#344e41]">{exam.title}</h2>
								</div>
								<p className="text-base text-[#588157]">{exam.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
