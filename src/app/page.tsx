'use client'
import { useState, useEffect } from 'react'

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showLogin, setShowLogin] = useState(false)

  const slides = [
    {
      img: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200",
      title: "Welcome to AIT Chikkamagaluru",
      subtitle: "Where Campus Life Comes Alive ✨"
    },
    {
      img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200",
      title: "Placements 2024",
      subtitle: "Dream big. Get placed bigger 💼"
    },
    {
      img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200",
      title: "Tech Events & Hackathons",
      subtitle: "Your stage is waiting 🎤"
    }
  ]

  const departments = [
    { name: "Computer Science", icon: "💻", color: "from-blue-500 to-cyan-500" },
    { name: "AI & Machine Learning", icon: "🤖", color: "from-purple-500 to-pink-500" },
    { name: "Data Science", icon: "📊", color: "from-green-500 to-emerald-500" },
    { name: "Information Science", icon: "🌐", color: "from-orange-500 to-red-500" },
    { name: "Electronics & Comm.", icon: "📡", color: "from-yellow-500 to-orange-500" },
    { name: "Electrical & Electronics", icon: "⚡", color: "from-indigo-500 to-blue-500" },
    { name: "Mechanical", icon: "⚙️", color: "from-gray-500 to-slate-500" },
    { name: "Civil", icon: "🏗️", color: "from-amber-500 to-yellow-500" },
    { name: "Robotics", icon: "🦾", color: "from-teal-500 to-cyan-500" }
  ]

  const sections = [
    { name: "Fee Details", icon: "💳", desc: "View fees & receipts", caption: "Fees today, future tomorrow 💫" },
    { name: "Notice Board", icon: "📢", desc: "Latest updates", caption: "Important things deserve attention 👀" },
    { name: "Events", icon: "🎉", desc: "Tech, cultural & more", caption: "If not now, then when? 🎯" },
    { name: "Exams", icon: "📚", desc: "Timetable & hall tickets", caption: "Go read yaar 📚 exams are coming 😭" },
    { name: "Placements", icon: "💼", desc: "Drives & success stories", caption: "Opportunities don’t wait 🚀" },
    { name: "Achievements", icon: "🏆", desc: "Student victories", caption: "Champions are made here 🏆" }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={darkMode? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-900 transition-all duration-500">

        {/* Navbar */}
        <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">CC</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Campus Connect</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">AIT Chikkamagaluru</p>
              </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:scale-110 transition">
                {darkMode? "☀️" : "🌙"}
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition hover:scale-105"
              >
                Login
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Slider - Netflix Style */}
        <div className="relative h-[70vh] mt-16 overflow-hidden">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide? 'opacity-100' : 'opacity-0'}}
            >
              <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-20 left-8 md:left-20 text-white max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">{slide.title}</h2>
                <p className="text-xl md:text-2xl text-gray-200 animate-fade-in">{slide.subtitle}</p>
                <button
                  onClick={() => setShowLogin(true)}
                  className="mt-6 bg-white text-gray-900 font-bold py-3 px-8 rounded-lg hover:scale-105 transition"
                >
                  Get Started →
                </button>
              </div>
            </div>
          ))}

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={w-2 h-2 rounded-full transition-all ${idx === currentSlide? 'bg-white w-8' : 'bg-white/50'}}
              />
            ))}
          </div>
        </div>

        {/* Live Announcement Ticker */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap">
            <span className="mx-8">📢 Exam registration ends in 3 days!</span>
            <span className="mx-8">🎉 Tech Fest 2024 registrations open</span>
            <span className="mx-8">💼 TCS Placement drive on 25th Oct</span>
            <span className="mx-8">🏆 CSE wins Smart India Hackathon</span>
          </div>
        </div>

        {/* Main Sections Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            One Campus. One Connection 💫
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <div
                key={section.name}
                className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => alert(${section.name} - Coming soon! Backend integration needed 🚀)}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition">{section.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{section.name}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{section.desc}</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 italic">{section.caption}</p>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition">→</div>
              </div>
            ))}
          </div>
        </div>

        {/* Departments Section */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-slate-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Departments at AIT
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {departments.map((dept) => (
                <div
                  key={dept.name}
                  className="bg-white/80 dark:bg-gray-700/80 backdrop-blur-lg rounded-xl p-4 text-center hover:scale-105 transition-all cursor-pointer border border-gray-200/50 dark:border-gray-600/50"
                  onClick={() => alert(${dept.name} Department - Faculty & notices coming soon! 📚)}
                >
                  <div className={w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${dept.color} flex items-center justify-center text-3xl}>
                    {dept.icon}
                  </div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{dept.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="mb-2">© 2024 Campus Connect - AIT Chikkamagaluru</p>
            <p className="text-sm text-gray-500">Got doubts? Campus Connect is always connected 🤝</p>
          </div>
        </footer>

        {/* Login Modal */}
        {showLogin && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowLogin(false)}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Login to Campus Connect</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Backend coming soon! This will have Student, Department & Admin logins.</p>
              <button onClick={() => setShowLogin(false)} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold">
                Close
              </button>
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
         .animate-marquee {
            animation: marquee 30s linear infinite;
          }
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
         .animate-fade-in {
            animation: fade-in 1s ease-out;
          }
        `}</style>
      </div>
    </div>
  )
}