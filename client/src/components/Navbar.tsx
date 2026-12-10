
function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-slate-900">
          BugRepro<span className="text-blue-600">.</span>
        </a>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#how-it-works" className="hover:text-blue-600">How it works</a>
          <a href="#technology" className="hover:text-blue-600">Technology</a>
          <a href="#about" className="hover:text-blue-600">About</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <a href="/login" className="text-sm font-semibold text-slate-800 hover:text-blue-600">
            Log in
          </a>

          <a
            href="#demo"
            className="hidden sm:inline-block border-2 border-blue-600 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-50"
          >
            Demo
          </a>

          <a
            href="/signup"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700"
          >
            Get Started
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
