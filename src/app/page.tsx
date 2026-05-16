export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-purple-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Campus Connect
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Connect with students on your campus
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
          Get Started
        </button>
      </div>
    </main>
  )
}