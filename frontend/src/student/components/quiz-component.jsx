import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { CheckCircle, XCircle, Star, Trophy, Clock, Target, ChevronLeft, RotateCcw, BookOpen, Brain, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { syllabusMap } from "@/lib/syllabusMap";
import { useTheme } from "@/components/ThemeProvider";

// QuizCard Component - Displays a card for each subject
function QuizCard({ subjectName, isDark }) {
	const router = useRouter();
	
	const handleStartQuiz = () => {
		// Navigate to quiz page with topic as query param
		router.push(`/student/quiz?topic=${encodeURIComponent(subjectName)}`);
	};
	
	return (
		<Card 
			className="hover:shadow-lg transition-all duration-300 cursor-pointer group"
			style={{
				backgroundColor: isDark ? "#1a1a24" : "#ffffff",
				borderColor: isDark ? "#2d2d3d" : "#e5e7eb"
			}}
		>
			<CardContent className="p-6">
				<div className="flex items-start justify-between">
					<div className="flex-1">
						<div className="flex items-center gap-2 mb-2">
							<BookOpen className="w-5 h-5 text-blue-500" />
							<h3 className="font-semibold text-lg">{subjectName}</h3>
						</div>
						<p className="text-sm opacity-70 mb-4">
							AI-powered diagnostic quiz
						</p>
						<div className="flex items-center gap-4 text-xs opacity-60 mb-4">
							<span className="flex items-center gap-1">
								<Clock className="w-3 h-3" />
								15-20 min
							</span>
							<span className="flex items-center gap-1">
								<Target className="w-3 h-3" />
								Adaptive
							</span>
						</div>
					</div>
					<Brain className="w-8 h-8 text-purple-500 opacity-50 group-hover:opacity-100 transition-opacity" />
				</div>
				<Button 
					onClick={handleStartQuiz}
					className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
				>
					<Sparkles className="w-4 h-4 mr-2" />
					Start AI Quiz
				</Button>
			</CardContent>
		</Card>
	);
}

// Main Quiz Component
export default function QuizComponent() {
	const { t } = useI18n();
	const { user } = useUser();
	const searchParams = useSearchParams();
	const router = useRouter();
	const { theme } = useTheme();
	const isDark = theme === "dark";
	
	// Get topic from URL query params
	const topicFromUrl = searchParams?.get('topic');
	
	// State for user's subjects
	const [userSubjects, setUserSubjects] = useState([]);
	
	// Get user's year and branch from metadata
	const userYear = user?.publicMetadata?.year;     // e.g., "2nd Year B.Tech"
	const userBranch = user?.publicMetadata?.branch; // e.g., "Computer Science & Engineering (CSE)"
	
	// Quiz state (for actual quiz taking)
	const [index, setIndex] = useState(0);
	const [selectedAnswers, setSelectedAnswers] = useState({});
	const [showResults, setShowResults] = useState(false);
	
	// Sample questions (you can replace this with API call based on topic)
	const questions = [
		{ q: '2 + 2 = ?', options: ['3', '4', '5'], answer: 1 },
		{ q: '5 x 3 = ?', options: ['8', '15', '10'], answer: 1 },
	];
	
	// Load user's subjects when component mounts or user data changes
	useEffect(() => {
		if (userYear && userBranch) {
			// Look up the subjects for the user's year
			const yearSyllabus = syllabusMap[userYear];
			
			if (yearSyllabus) {
				// Find the subjects for their specific branch (or 'all' for 1st years)
				const subjects = yearSyllabus[userBranch] || yearSyllabus['all'] || [];
				setUserSubjects(subjects);
			}
		}
	}, [userYear, userBranch]);
	
	// If no topic is selected, show the quiz selection screen
	if (!topicFromUrl) {
		return (
			<div className="space-y-6">
				{/* Header Section */}
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
						AI-Powered Diagnostic Quizzes
					</h1>
					<p className="text-sm opacity-70">
						Personalized quizzes based on your {userYear} - {userBranch} curriculum
					</p>
				</div>
				
				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
					<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-3 rounded-lg bg-purple-500/10">
								<BookOpen className="w-6 h-6 text-purple-500" />
							</div>
							<div>
								<p className="text-2xl font-bold">{userSubjects.length}</p>
								<p className="text-xs opacity-60">Available Subjects</p>
							</div>
						</CardContent>
					</Card>
					
					<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-3 rounded-lg bg-blue-500/10">
								<Brain className="w-6 h-6 text-blue-500" />
							</div>
							<div>
								<p className="text-2xl font-bold">AI</p>
								<p className="text-xs opacity-60">Adaptive Learning</p>
							</div>
						</CardContent>
					</Card>
					
					<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-3 rounded-lg bg-green-500/10">
								<Trophy className="w-6 h-6 text-green-500" />
							</div>
							<div>
								<p className="text-2xl font-bold">100%</p>
								<p className="text-xs opacity-60">Progress Tracking</p>
							</div>
						</CardContent>
					</Card>
				</div>
				
				{/* Quiz Cards Section */}
				<div>
					<h2 className="text-xl font-semibold mb-4">Your Quizzes</h2>
					{userSubjects.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{userSubjects.map((subject, idx) => (
								<QuizCard 
									key={idx} 
									subjectName={subject}
									isDark={isDark}
								/>
							))}
						</div>
					) : (
						<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
							<CardContent className="p-8 text-center">
								<Brain className="w-16 h-16 mx-auto mb-4 opacity-30" />
								<p className="text-lg mb-2">No Subjects Found</p>
								<p className="text-sm opacity-60">
									Please ensure your profile has year and branch information set up.
								</p>
							</CardContent>
						</Card>
					)}
				</div>
			</div>
		);
	}
	
	// Quiz taking interface (when a topic is selected)
	const q = questions[index];
	
	const handleAnswerSelect = (optionIndex) => {
		setSelectedAnswers({
			...selectedAnswers,
			[index]: optionIndex
		});
	};
	
	const handleSubmit = () => {
		setShowResults(true);
	};
	
	const handleRetry = () => {
		setIndex(0);
		setSelectedAnswers({});
		setShowResults(false);
	};
	
	const handleBackToQuizzes = () => {
		router.push('/student/quiz');
	};
	
	const correctCount = Object.entries(selectedAnswers).filter(
		([qIndex, answer]) => questions[parseInt(qIndex)].answer === answer
	).length;
	
	if (showResults) {
		return (
			<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Trophy className="w-6 h-6 text-yellow-500" />
						Quiz Results - {topicFromUrl}
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="text-center py-8">
						<div className="text-6xl font-bold mb-2">
							{Math.round((correctCount / questions.length) * 100)}%
						</div>
						<p className="text-sm opacity-60">
							You got {correctCount} out of {questions.length} questions correct
						</p>
					</div>
					
					<div className="flex gap-3">
						<Button onClick={handleRetry} variant="outline" className="flex-1">
							<RotateCcw className="w-4 h-4 mr-2" />
							Retry Quiz
						</Button>
						<Button onClick={handleBackToQuizzes} className="flex-1">
							<ChevronLeft className="w-4 h-4 mr-2" />
							Back to Quizzes
						</Button>
					</div>
				</CardContent>
			</Card>
		);
	}
	
	return (
		<Card style={{ backgroundColor: isDark ? "#1a1a24" : "#ffffff" }}>
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2">
						<BookOpen className="w-5 h-5" />
						{topicFromUrl}
					</CardTitle>
					<Button variant="ghost" size="sm" onClick={handleBackToQuizzes}>
						<ChevronLeft className="w-4 h-4 mr-1" />
						Back
					</Button>
				</div>
				<Progress value={((index + 1) / questions.length) * 100} className="mt-2" />
				<p className="text-xs opacity-60 mt-1">
					Question {index + 1} of {questions.length}
				</p>
			</CardHeader>
			<CardContent>
				<p className="mb-4 text-lg font-medium">{q.q}</p>
				<div className="space-y-2 mb-6">
					{q.options.map((opt, i) => (
						<Button 
							key={i} 
							variant={selectedAnswers[index] === i ? "default" : "outline"}
							className="w-full justify-start text-left h-auto py-3"
							onClick={() => handleAnswerSelect(i)}
						>
							{selectedAnswers[index] === i && <CheckCircle className="w-4 h-4 mr-2" />}
							{opt}
						</Button>
					))}
				</div>
				<div className="flex justify-between gap-3">
					<Button 
						variant="outline" 
						onClick={() => setIndex(Math.max(0, index - 1))}
						disabled={index === 0}
					>
						<ChevronLeft className="w-4 h-4 mr-1" />
						{t.common.prev()}
					</Button>
					{index === questions.length - 1 ? (
						<Button 
							onClick={handleSubmit}
							disabled={Object.keys(selectedAnswers).length !== questions.length}
						>
							Submit Quiz
						</Button>
					) : (
						<Button 
							onClick={() => setIndex(Math.min(questions.length - 1, index + 1))}
						>
							{t.common.next()}
							<ChevronLeft className="w-4 h-4 ml-1 rotate-180" />
						</Button>
					)}
				</div>
			</CardContent>
		</Card>
	);
}
