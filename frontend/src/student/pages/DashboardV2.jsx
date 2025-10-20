import { BookOpen, Shield, Flame, Star, Gift, Trophy, Brain } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { useUser } from '@clerk/nextjs';
import { useI18n } from '@/i18n/useI18n';
import { StreakStats } from '@/components/StreakWidget';
import AIChatbotFAB from '@/components/AIChatbotFAB';

export default function DashboardV2({ user = {} }) {
  const { user: clerkUser } = useUser();
  const name = clerkUser?.fullName || clerkUser?.firstName || user.name || 'Student';
  const { t } = useI18n();
  
  // Get user's year and branch from metadata
  const userYear = clerkUser?.publicMetadata?.year;     // e.g., "2nd Year B.Tech"
  const userBranch = clerkUser?.publicMetadata?.branch; // e.g., "Computer Science & Engineering (CSE)"
  
  // AI-driven personalization data (replace with actual AI logic)
  const aiRecommendation = {
    topic: 'Data Structures',
    module: 'Big O Notation',
    challengeTopic: 'Digital Electronics'
  };

  // Master list of all courses
  const allCourses = [
    // Common First Year Courses
    { 
      id: 1, 
      name: t.courses.titles.basicElectrical?.() || 'Basic Electrical Engineering', 
      progress: 45, 
      color: 'from-yellow-500 to-orange-600', 
      icon: '⚡',
      appliesToYear: ["1st Year B.Tech"],
      appliesToBranch: ["all"] // All branches in 1st year
    },
    { 
      id: 2, 
      name: t.courses.titles.engineeringMechanics?.() || 'Engineering Mechanics', 
      progress: 68, 
      color: 'from-blue-500 to-cyan-600', 
      icon: '⚙️',
      appliesToYear: ["1st Year B.Tech"],
      appliesToBranch: ["all"]
    },
    { 
      id: 3, 
      name: t.courses.titles.engineeringMath?.() || 'Engineering Mathematics', 
      progress: 55, 
      color: 'from-green-500 to-teal-600', 
      icon: '📐',
      appliesToYear: ["1st Year B.Tech"],
      appliesToBranch: ["all"]
    },
    
    // Computer Science Courses (2nd-4th Year)
    { 
      id: 4, 
      name: t.courses.titles.dataStructures?.() || 'Data Structures & Algorithms', 
      progress: 32, 
      color: 'from-purple-500 to-pink-600', 
      icon: '💻',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Computer Science & Engineering (CSE)"]
    },
    { 
      id: 5, 
      name: t.courses.titles.operatingSystems?.() || 'Operating Systems', 
      progress: 48, 
      color: 'from-indigo-500 to-blue-600', 
      icon: '🖥️',
      appliesToYear: ["3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Computer Science & Engineering (CSE)"]
    },
    { 
      id: 6, 
      name: t.courses.titles.dbms?.() || 'Database Management Systems', 
      progress: 62, 
      color: 'from-cyan-500 to-blue-600', 
      icon: '🗄️',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech"],
      appliesToBranch: ["Computer Science & Engineering (CSE)"]
    },
    
    // Mechanical Engineering Courses
    { 
      id: 7, 
      name: t.courses.titles.thermodynamics?.() || 'Thermodynamics', 
      progress: 38, 
      color: 'from-red-500 to-orange-600', 
      icon: '🔥',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Mechanical Engineering"]
    },
    { 
      id: 8, 
      name: t.courses.titles.fluidMechanics?.() || 'Fluid Mechanics', 
      progress: 52, 
      color: 'from-blue-400 to-cyan-500', 
      icon: '💧',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech"],
      appliesToBranch: ["Mechanical Engineering"]
    },
    { 
      id: 9, 
      name: t.courses.titles.machineDesign?.() || 'Machine Design', 
      progress: 44, 
      color: 'from-gray-500 to-slate-600', 
      icon: '⚙️',
      appliesToYear: ["3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Mechanical Engineering"]
    },
    
    // Electronics & Communication Courses
    { 
      id: 10, 
      name: t.courses.titles.digitalElectronics?.() || 'Digital Electronics', 
      progress: 58, 
      color: 'from-green-500 to-emerald-600', 
      icon: '🔌',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Electronics & Communication (ECE)"]
    },
    { 
      id: 11, 
      name: t.courses.titles.signalsAndSystems?.() || 'Signals and Systems', 
      progress: 42, 
      color: 'from-purple-400 to-indigo-500', 
      icon: '📡',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech"],
      appliesToBranch: ["Electronics & Communication (ECE)"]
    },
    { 
      id: 12, 
      name: t.courses.titles.vlsiDesign?.() || 'VLSI Design', 
      progress: 36, 
      color: 'from-teal-500 to-cyan-600', 
      icon: '🔬',
      appliesToYear: ["3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Electronics & Communication (ECE)"]
    },
    
    // Civil Engineering Courses
    { 
      id: 13, 
      name: t.courses.titles.structuralAnalysis?.() || 'Structural Analysis', 
      progress: 50, 
      color: 'from-orange-500 to-red-600', 
      icon: '🏗️',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Civil Engineering"]
    },
    { 
      id: 14, 
      name: t.courses.titles.geotechnicalEngineering?.() || 'Geotechnical Engineering', 
      progress: 46, 
      color: 'from-amber-500 to-yellow-600', 
      icon: '🌍',
      appliesToYear: ["3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Civil Engineering"]
    },
    
    // Electrical Engineering Courses
    { 
      id: 15, 
      name: t.courses.titles.powerSystems?.() || 'Power Systems', 
      progress: 54, 
      color: 'from-yellow-400 to-orange-500', 
      icon: '⚡',
      appliesToYear: ["2nd Year B.Tech", "3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Electrical Engineering"]
    },
    { 
      id: 16, 
      name: t.courses.titles.controlSystems?.() || 'Control Systems', 
      progress: 48, 
      color: 'from-indigo-400 to-purple-500', 
      icon: '🎛️',
      appliesToYear: ["3rd Year B.Tech", "4th Year B.Tech"],
      appliesToBranch: ["Electrical Engineering"]
    },
  ];

  // Filter courses based on user's year and branch
  const displayedCourses = allCourses.filter(course => {
    const yearMatch = course.appliesToYear.includes(userYear);
    const branchMatch = course.appliesToBranch.includes(userBranch) || course.appliesToBranch.includes('all');
    
    return yearMatch && branchMatch;
  });

  // If no courses match or user data is missing, show a default set
  const coursesToDisplay = displayedCourses.length > 0 ? displayedCourses.slice(0, 3) : allCourses.slice(0, 3);

  return (
    <div className="min-h-screen pb-10">
      {/* Header is provided by the global app layout; no local profile button here */}

      {/* Header strip with small badges */}
      <div className="max-w-7xl mx-auto px-4 pt-4 grid gap-3 md:grid-cols-3">
        <div className="flex items-center gap-2">
          <StreakStats userId={clerkUser?.id || 'demo-student'} />
          <div className="px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-200">2150 {t.common.xp()}</div>
          <div className="px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200">{t.common.level()} 10</div>
        </div>
  <div className="hidden md:flex items-center justify-center text-xs text-foreground/70">{t.dashboardV2.updatedAgo({ time: '1 min' })}</div>
        <div className="hidden md:flex items-center justify-end gap-2" />
      </div>

      {/* Big welcome banner - AI Personalized */}
      <div className="max-w-7xl mx-auto px-4 mt-3">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white shadow">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-5 h-5" />
              <p className="text-sm opacity-90">{t.dashboardV2.welcomeBrand()}</p>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold">{t.dashboardV2.bannerTitle()}</h1>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mt-3 border border-white/20">
              <p className="text-xs font-medium opacity-90 mb-1">🤖 AI Rationale:</p>
              <p className="text-sm opacity-95">
                {t.dashboardV2.bannerSubtitle({ topic: aiRecommendation.topic, module: aiRecommendation.module })}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <Button className="bg-white text-black hover:bg-white/90 font-medium">{t.dashboardV2.continueLearning()}</Button>
              <div className="text-xs text-gray-200">{t.dashboardV2.recent({ topic: 'Engineering Mechanics', percent: 68 })}</div>
            </div>
          </div>
          <div className="absolute right-4 top-4 opacity-20">
            <Brain size={80} />
          </div>
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-white/10 rounded-full" />
        </div>
      </div>

      {/* Today's AI Challenge card */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 text-white grid place-items-center text-lg font-bold">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-foreground/70 flex items-center gap-2">
                    {t.dashboardV2.todaysChallenge()}
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs rounded-full font-medium">AI Powered</span>
                  </div>
                  <div className="font-medium text-lg">{t.dashboardV2.challengeTitle()}</div>
                  <div className="text-xs text-foreground/60 mt-1 italic">
                    💡 {t.dashboardV2.challengeRationale?.({ topic: aiRecommendation.challengeTopic }) || `To strengthen your '${aiRecommendation.challengeTopic}' basics based on your last quiz.`}
                  </div>
                  <div className="text-xs text-foreground/70 mt-1">{t.dashboardV2.completedFraction({ a: 2, b: 3 })}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-28">
                  <Progress value={66} className="h-2" />
                </div>
                <Button size="sm" className="light:text-black bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700">
                  {t.dashboardV2.aiChallengeButton?.() || 'Start AI Challenge'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats row */}
      <div className="max-w-7xl mx-auto px-4 mt-4 grid gap-4 grid-cols-2 md:grid-cols-4">
        {[
          { label: t.dashboardV2.stats.thisWeek(), value: `4.5 ${t.common.hrs()}` },
          { label: t.dashboardV2.stats.lessons(), value: '12' },
          { label: t.dashboardV2.stats.quizzes(), value: '8' },
          { label: t.dashboardV2.stats.streak(), value: `18 ${t.common.days()}` },
        ].map((s) => (
          <Card key={s.label}><CardContent className="p-4 text-center">
            <div className="text-xs text-foreground/70">{s.label}</div>
            <div className="text-xl font-semibold">{s.value}</div>
          </CardContent></Card>
        ))}
      </div>

      {/* Featured courses + recent activity */}
      <div className="max-w-7xl mx-auto px-4 mt-4 grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium flex items-center gap-2">
                {t.dashboardV2.featuredCourses()}
                <span className="text-xs text-foreground/60 font-normal">🎓</span>
              </div>
              <button className="text-xs text-blue-600">{t.dashboardV2.viewAll()}</button>
            </div>
            <div className="space-y-3">
              {coursesToDisplay.map((c) => (
                <div key={c.name} className="p-3 rounded-lg border bg-card hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center text-2xl`}>
                      {c.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium light:text-black text-sm">{c.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={c.progress} className="h-2 flex-1" />
                        <span className="text-xs text-foreground/70">{c.progress}%</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="light:text-black text-xs">
                      {t.dashboardV2.viewSkillTree?.() || 'View Skill Tree'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="font-medium mb-3">{t.dashboardV2.recentActivity()}</div>
            <div className="space-y-3">
              {[
                { title: 'Circuit Analysis Lab', time: '1 hour ago', icon: '⚡' },
                { title: 'Data Structures Quiz #5', time: '1 day ago', icon: '💻' },
                { title: 'Engineering Mechanics Badge', time: '2 days ago', icon: '🏆' },
              ].map((a) => (
                <div key={a.title} className="p-3 rounded-lg border bg-card flex items-center justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{a.icon}</span>
                    <div>
                      <div className="font-medium light:text-black text-sm">{a.title}</div>
                      <div className="text-xs text-foreground/70">{a.time}</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="light:text-black">{t.common.view()}</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="max-w-7xl mx-auto px-4 mt-4 grid md:grid-cols-4 gap-4">
        {[
          { label: t.actions.browseCourses(), icon: <BookOpen className="w-5 h-5" /> },
          { label: t.actions.takeQuiz(), icon: <Trophy className="w-5 h-5" /> },
          { label: t.actions.unlockReward(), icon: <Gift className="w-5 h-5" /> },
          { label: t.nav.achievements(), icon: <Star className="w-5 h-5" /> },
        ].map((q) => (
          <Button key={q.label} variant="outline" className="h-auto py-4 flex items-center justify-center gap-2 light:text-black">
            {q.icon}
            <span>{q.label}</span>
          </Button>
        ))}
      </div>

      {/* AI Chatbot Floating Action Button */}
      <AIChatbotFAB />
    </div>
  );
}
