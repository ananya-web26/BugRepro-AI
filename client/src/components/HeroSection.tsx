
function HeroSection() {
  return (
    <section className="bg-slate-50 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-5 min-h-[560px]">

      {/* Left content */}
      <div className="md:col-span-3 p-8 md:p-12 lg:p-16 flex flex-col justify-center">

        <span className="text-blue-600 font-semibold text-sm mb-6">
          AI-POWERED BUG INVESTIGATION
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-slate-900">
          Find bugs.
          <br />
          Understand them.
          <br />
          <span className="text-blue-600">
            Reproduce them.
          </span>
        </h1>

        <p className="text-slate-600 text-base md:text-lg leading-relaxed mt-6 max-w-xl">
          Stop guessing what went wrong. BugRepro helps developers
          investigate errors, discover possible causes and create
          reproducible test cases with AI.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <a
            href="/signup"
            className="bg-blue-600 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </a>

          <a
            href="#how-it-works"
            className="border border-slate-300 text-slate-800 px-7 py-3.5 rounded-full font-semibold hover:bg-slate-100 transition"
          >
            See How It Works →
          </a>
        </div>

        {/* Trust message */}
        <div className="border-t border-blue-200 mt-16 pt-6">
          <p className="text-sm text-slate-600">
            ✓ Built for developers. Designed for better debugging.
          </p>
        </div>

      </div>

      {/* Right visual preview */}
      <div className="md:col-span-2 bg-blue-100 p-6 md:p-8 flex items-center justify-center">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Preview header */}
          <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
            <span className="font-semibold text-slate-800 text-sm">
              Bug Investigation
            </span>
            <span className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full">
              Open
            </span>
          </div>

          {/* Bug details */}
          <div className="p-5 space-y-5">

            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">
                Report #BR-024
              </p>
              <h3 className="text-lg font-bold text-slate-900 mt-2">
                Checkout page goes blank
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                Page crashes after applying an expired coupon code.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-semibold mb-2">
                ERROR LOG
              </p>
              <code className="text-xs text-red-600 break-all">
                TypeError: Cannot read properties of undefined
              </code>
            </div>

            {/* AI analysis */}
            <div className="border border-blue-100 bg-blue-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <p className="text-sm font-bold text-blue-800">
                  AI Investigation
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                Possible cause: The checkout component may not handle
                an expired coupon response correctly.
              </p>

              <div className="mt-4 pt-3 border-t border-blue-100">
                <p className="text-xs font-semibold text-blue-700">
                  Suggested next step
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Reproduce with an expired coupon and inspect the response.
                </p>
              </div>
            </div>

            {/* Bottom status */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Investigation preview</span>
              <span>Powered by AI</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  )
}

export default HeroSection
