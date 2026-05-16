'use client'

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
              <a
                href="#register-interest"
                onClick={() => {
                  setTimeout(() => {
                    document.getElementById('name-field')?.focus()
                  }, 300)
                }}
                className="bg-blue-500 hover:bg-blue-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl inline-flex items-center"
              >
                Register Interest
              </a>

              <a
                href="#learn-more-mtd"
                className="bg-white/10 hover:bg-white/20 border border-white/20 transition px-8 py-4 rounded-2xl text-lg font-semibold inline-flex items-center"
              >
                Learn About MTD
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-slate-300 text-sm">
              <div>✓ MTD quarterly submissions</div>
              <div>✓ Self-assessment support</div>
              <div>✓ Digital record keeping support</div>
              <div>✓ UK-based support</div>
            </div>
          </div>

          <div>
            <div
              id="register-interest"
              className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6">
                Register Your Interest
              </h2>

              <form 
                action="https://formspree.io/f/mgodbgwv"
                method="POST"
                className="space-y-4"
              >
                <input
                  id="name-field"
                  name="name"
                  autoFocus
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <input
                  name="occupation"
                  type="text"
                  placeholder="Occupation or Income Type (e.g. Electrician, Landlord, Freelancer)"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <select
                  name="income"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-600">
                  <option>Estimated Annual Income</option>
                  <option>£20k - £50k</option>
                  <option>£50k - £75k</option>
                  <option>£75k - £100k</option>
                  <option>£100k+</option>
                </select>

                <textarea
                  name="message"
                  placeholder="What concerns you most about MTD?"
                  rows={4}
                  className="w-full border border-slate-300 rounded-xl px-4 py-3"
                />

                <button className="w-full bg-blue-600 hover:bg-blue-500 transition text-white py-4 rounded-xl font-semibold text-lg">
                  Submit Interest Form
                </button>
              </form>

              <div className="text-sm text-slate-500 mt-4 space-y-2">
                <p>
                  No phone calls required. Simply register your interest and we’ll keep you updated as our MTD support service launches.
                </p>

                <p className="text-base font-medium text-slate-700">
                  Prefer to email instead? Contact us directly at <a href="mailto:hello@mtd.help" className="text-blue-700 font-semibold hover:underline">hello@mtd.help</a>
                </p>
              </div>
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

      {/* Learn More About MTD */}
      <section id="learn-more-mtd" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-6">
              Learn More About Making Tax Digital
            </h2>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Making Tax Digital (MTD) is HMRC’s move towards a more digital tax system. Many landlords, sole traders, and self-employed people will soon need to keep digital records and submit updates to HMRC more regularly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-4">
                What Is MTD?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Making Tax Digital is a government initiative designed to modernise the UK tax system by requiring digital record keeping and more frequent submissions.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-4">
                Who Will Be Affected?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                MTD will affect many landlords, self-employed people, sole traders, and higher earners who currently complete self-assessment tax returns.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-4">
                How We Can Help
              </h3>

              <p className="text-slate-600 leading-relaxed">
                We aim to provide affordable, simple support to help people understand their obligations, stay compliant, and reduce stress.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="https://www.gov.uk/guidance/sign-up-your-business-for-making-tax-digital-for-income-tax"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-semibold transition shadow-lg"
            >
              Read Official HMRC MTD Guidance
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-6">
              Frequently Asked Questions
            </h2>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Here are some of the most common questions people currently have about Making Tax Digital.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-3">
                When will Making Tax Digital apply?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                HMRC is gradually introducing Making Tax Digital requirements for self-employed people, landlords, and others with qualifying income over certain thresholds.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-3">
                Will I need accounting software?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Many people affected by MTD will need software capable of maintaining digital records and submitting information to HMRC electronically.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-3">
                What if I already have an accountant?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                You may already be fully covered. However, many people are exploring additional support, software guidance, bookkeeping help, or lower-cost MTD assistance.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-semibold mb-3">
                Will quarterly submissions increase my workload?
              </h3>

              <p className="text-slate-600 leading-relaxed">
                For many people, MTD may involve more regular record keeping and reporting. The right support and systems can help make this process much simpler.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-6">
              About Us
            </h2>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              MTD.help is being developed by experienced professionals with backgrounds in business, finance, taxation, and customer support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                Colin
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Add your personal biography here. This is a great place to explain your background, business experience, customer service approach, and why you decided to launch MTD.help.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                Accountant Partner
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Add your accountant partner biography here. You could include their qualifications, years of experience, areas of expertise, and experience helping individuals and businesses with tax matters.
              </p>
            </div>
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

          <a
            href="#register-interest"
            onClick={() => {
              setTimeout(() => {
                document.getElementById('name-field')?.focus()
              }, 300)
            }}
            className="bg-blue-500 hover:bg-blue-400 transition px-10 py-5 rounded-2xl text-xl font-semibold shadow-2xl inline-flex items-center"
          >
            Register Interest Today
          </a>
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
