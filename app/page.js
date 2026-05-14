export default function MTDWebsite() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-500/20 border border-blue-300/30 rounded-full px-4 py-2 text-sm mb-6">
              Making Tax Digital Support Across The UK
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Simple, Stress-Free Support For Making Tax Digital
            </h1>

            <p className="text-xl text-slate-200 mb-8 leading-relaxed">
              Learn what Making Tax Digital means for you and register your interest in affordable MTD support for sole traders, landlords, self-employed people, and higher earners affected by HMRC’s new digital tax rules.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-500 hover:bg-blue-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl">
                Register Interest
              </button>

              <button className="bg-white/10 hover:bg-white/20 border border-white/20 transition px-8 py-4 rounded-2xl text-lg font-semibold">
                Learn About MTD
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-slate-300 text-sm">
              <div>✓ MTD quarterly submissions</div>
              <div>✓ Self-assessment support</div>
              <div>✓ Digital record keeping support</div>
              <div>✓ UK-based support</div>
            </div>
          </div>

          <div>
            <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6">
                Register Your Interest
              </h2>

              <form 
              action="https://formspree.io/f/mgodbgwv"
              method="POST"
              className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <input
                  type="text"
                  name="occupation"
                  placeholder="Occupation or Income Type (e.g. Electrician, Landlord, Freelancer)"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <select name="income" className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-600">
                  <option value="">Estimated Annual Income</option>
                  <option value="20-50">£20k - £50k</option>
                  <option value="50-75">£50k - £75k</option>
                  <option value="75-100">£75k - £100k</option>
                  <option value="100-plus">£100k+</option>
                </select>

                <textarea
                  name="concerns"
                  placeholder="What concerns you most about MTD?"
                  rows={4}
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <button className="w-full bg-blue-600 hover:bg-blue-500 transition text-white py-4 rounded-xl font-semibold text-lg" type="submit">
                  Submit Interest Form
                </button>
              </form>

              <p className="text-sm text-slate-500 mt-4">
                No phone calls required. Simply register your interest and we’ll keep you updated as our MTD support service launches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Confused About Making Tax Digital?
          </h2>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-14">
            You’re not alone. Many landlords, sole traders, self-employed people, and higher earners are unsure how quarterly HMRC submissions work, what software they need, or how to stay compliant under Making Tax Digital.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-2xl font-semibold mb-3">
                Quarterly Filing
              </h3>
              <p className="text-slate-600 leading-relaxed">
                MTD means regular digital record keeping and quarterly submissions to HMRC.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
              <div className="text-4xl mb-4">🧾</div>
              <h3 className="text-2xl font-semibold mb-3">
                Bookkeeping Stress
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Receipts, invoices, expenses, and categorisation can quickly become overwhelming.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="text-2xl font-semibold mb-3">
                Avoid Penalties
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Missing deadlines or keeping inaccurate records could result in HMRC penalties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Affordable MTD Support
          </h2>

          <p className="text-2xl text-slate-700 leading-relaxed max-w-3xl mx-auto">
            With prices expected to start from as little as <span className="font-bold text-blue-700">£25 per month</span>, register your interest below and stay informed as our Making Tax Digital support service launches.
          </p>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Who We Expect To Help
            </h2>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We expect to support a wide range of people and businesses impacted by Making Tax Digital.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              'Electricians',
              'Builders',
              'Plumbers',
              'Landlords',
              'Drivers',
              'Freelancers',
              'Tradespeople',
              'Consultants',
              'Property Owners',
              'Self-Employed Professionals',
              'Higher Earners'
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-100 rounded-2xl p-6 text-center font-semibold text-lg"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Don’t Leave MTD Until The Last Minute
          </h2>

          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Register your interest today and be among the first to hear when our MTD support service officially launches.
          </p>

          <button className="bg-blue-500 hover:bg-blue-400 transition px-10 py-5 rounded-2xl text-xl font-semibold shadow-2xl">
            Register Interest Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="text-white text-2xl font-bold mb-2">
              MTD Assist UK
            </div>

            <p>
              Helping people across the UK prepare for Making Tax Digital and HMRC’s new reporting requirements.
            </p>
          </div>

          <div className="space-y-2">
            <div>Email: hello@mtd.help</div>
            <div>Online enquiries only during launch phase</div>
            <div>United Kingdom</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
