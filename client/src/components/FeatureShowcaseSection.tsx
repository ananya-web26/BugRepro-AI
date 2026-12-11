type FeatureVisualType = 'report' | 'investigation' | 'tests'

const features: {
  label: string
  title: string
  description: string
  color: string
  textColor: string
  descriptionColor: string
  visual: FeatureVisualType
}[] = [
  {
    label: 'BUG REPORTING',
    title: 'Capture the context behind a bug.',
    description:
      'Keep expected and actual behaviour, severity, environment details, attachments and logs together.',
    color: 'bg-[#FFD0A7]',
    textColor: 'text-slate-950',
    descriptionColor: 'text-slate-700',
    visual: 'report',
  },
  {
    label: 'AI INVESTIGATION',
    title: 'Investigate with code in context.',
    description:
      'Use stack traces and related source files to develop evidence-backed hypotheses. AI suggestions stay clearly marked for review.',
    color: 'bg-[#416FE0]',
    textColor: 'text-white',
    descriptionColor: 'text-blue-100',
    visual: 'investigation',
  },
  {
    label: 'REPRODUCTION STUDIO',
    title: 'Leave with a plan you can verify.',
    description:
      'Record trigger conditions and test scenarios to help confirm a fix and catch regressions later.',
    color: 'bg-[#D7E9E2]',
    textColor: 'text-slate-950',
    descriptionColor: 'text-slate-700',
    visual: 'tests',
  },
]

function FeatureVisual({ type }: { type: FeatureVisualType }) {
  if (type === 'report') {
    return (
      <div className="w-full max-w-[280px] rounded-xl bg-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-slate-700">BUG REPORT</p>
          <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-semibold text-red-700">
            High
          </span>
        </div>
        <div className="mt-4 space-y-3">
          <div className="rounded-md bg-slate-100 p-3">
            <p className="text-[10px] font-semibold text-slate-400">TITLE</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              Checkout page goes blank
            </p>
          </div>
          <div className="rounded-md bg-red-50 p-3">
            <p className="text-[10px] font-semibold text-red-500">ERROR LOG</p>
            <p className="mt-1 text-xs text-red-700">
              TypeError: Cannot read property...
            </p>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Environment details</span>
            <span>BR-024</span>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'investigation') {
    return (
      <div className="w-full max-w-[280px] rounded-xl bg-white p-4 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <p className="text-sm font-bold text-slate-800">AI investigation</p>
        </div>
        <div className="mt-4 rounded-lg bg-blue-50 p-3">
          <p className="text-[10px] font-bold text-blue-700">POSSIBLE CAUSE</p>
          <p className="mt-2 text-sm text-slate-700">
            Expired coupon response may not be handled correctly.
          </p>
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 p-3">
          <p className="text-[10px] font-bold text-slate-500">CODE EVIDENCE</p>
          <div className="mt-2 space-y-2">
            <div className="h-2 w-full rounded-full bg-slate-100" />
            <div className="h-2 w-4/5 rounded-full bg-slate-100" />
            <div className="h-2 w-3/5 rounded-full bg-slate-100" />
          </div>
          <p className="mt-3 text-[10px] font-medium text-blue-700">
            Review supporting code →
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-[280px] rounded-xl bg-white p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-800">Reproduction plan</p>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          In review
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {[
          'Open the checkout page',
          'Apply an expired coupon',
          'Observe the blank screen',
        ].map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
              {index + 1}
            </span>
            <span className="text-xs text-slate-700">{step}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-md bg-emerald-50 p-2 text-xs font-semibold text-emerald-700">
        Ready for developer review
      </div>
    </div>
  )
}

function FeatureShowcaseSection() {
  return (
    <section id="features" className="py-12">
      <div className="space-y-0">
        {features.map((feature, index) => (
          <article
            key={feature.label}
            className={`sticky rounded-3xl ${feature.color} p-5 shadow-xl ring-1 ring-black/5 sm:p-8 lg:p-10 ${
              index > 0 ? '-mt-5' : ''
            }`}
            style={{ top: `${32 + index * 18}px`, zIndex: index + 1 }}
          >
            <div className="grid items-center gap-7 lg:min-h-[300px] lg:grid-cols-[minmax(230px,0.9fr)_minmax(0,1.3fr)_180px] lg:gap-10">
              <div className="flex min-h-56 items-center justify-center rounded-2xl bg-black/5 p-4 sm:min-h-64">
                <FeatureVisual type={feature.visual} />
              </div>

              <div className="py-2">
                <span className="inline-block rounded-full bg-slate-950 px-4 py-2 text-[10px] font-semibold tracking-wider text-white sm:text-xs">
                  {feature.label}
                </span>
                <h3
                  className={`mt-5 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl ${feature.textColor}`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${feature.descriptionColor}`}
                >
                  {feature.description}
                </p>
              </div>

              <div className="flex items-center border-t border-slate-950/30 pt-5 lg:h-full lg:items-start lg:justify-end lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                <a
                  href="#features"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Learn more <span aria-hidden="true" className="ml-2">→</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeatureShowcaseSection
