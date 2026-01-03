import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3 border-r border-yellow-500/40 pr-4">
          <img
            src="/points-planner-logo.png"
            alt="The Points Planner logo"
            className="h-10 w-10 rounded-full shadow-sm"
            onError={(e) => {
              // Fallback if the image isn't found
              e.currentTarget.style.display = "none";
              const fallback = document.getElementById("tpp-logo-fallback");
              if (fallback) fallback.style.display = "flex";
            }}
          />
          <div
            id="tpp-logo-fallback"
            className="hidden h-10 w-10 rounded-full bg-gray-900 text-white items-center justify-center text-xs font-semibold"
            aria-label="The Points Planner"
          >
            TPP
          </div>
          <span className="font-semibold text-lg">The Points Planner</span>
        </div>
        <div className="space-x-6 text-sm hidden md:block">
          <a href="#services">Services</a>
          <a href="#how">How It Works</a>
          <a href="#results">Results</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="#book" className="font-medium">Book</a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ title, subtitle, bg, cta }) {
  return (
    <section
      className="relative px-6 py-36 text-white"
      style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative max-w-6xl mx-auto">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-semibold mb-6">
          {title}
        </motion.h1>
        <p className="text-lg md:text-2xl max-w-3xl mb-10">{subtitle}</p>
        <Button size="lg">{cta}</Button>
      </div>
    </section>
  );
}

export default function PointsPlannerSite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      {/* HOME */}
      <Hero
        title="Family & Couple Travel — Optimized"
        subtitle="We turn everyday spending into unforgettable trips using a clear, personalized credit card and points strategy."
        bg="/images/family-travel.jpg"
        cta="Book a Strategy Session"
      />

      {/* TRUST BAR */}
      <section className="px-6 py-10 bg-white border-b">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 text-center text-sm text-gray-600">
          <div>✔ Personalized Strategy</div>
          <div>✔ No Risky Tactics</div>
          <div>✔ Families & Couples Focus</div>
          <div>✔ Clear, Actionable Plans</div>
        </div>
      </section>

      {/* HOW */}
      <section className="px-6 py-28 bg-white" id="how">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{ title: "1. Clarify Goals", text: "We review your travel plans, household spending, and existing cards." }, { title: "2. Build Strategy", text: "You receive a personalized, compliant roadmap for earning points." }, { title: "3. Travel Smarter", text: "We guide you on using points for real flights and hotels." }].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <Card className="rounded-2xl shadow-sm h-full">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Hero
        title="Points & Card Strategy Session"
        subtitle="A 90‑minute private consultation built for families and couples who want clarity and confidence."
        bg="/images/airplane-wing.jpg"
        cta="Schedule & Pay"
      />
      <section className="px-6 py-24 max-w-4xl mx-auto" id="services">
        <Card className="rounded-3xl shadow-md">
          <CardContent className="p-10">
            <ul className="space-y-3 mb-8 text-lg">
              <li>✔ Personalized credit card recommendations</li>
              <li>✔ 12‑month points earning plan</li>
              <li>✔ Trip redemption guidance</li>
              <li>✔ Written summary after the call</li>
            </ul>
            <div className="flex items-center justify-between flex-wrap gap-6">
              <p className="text-2xl font-semibold">$250 – $400</p>
              <Button size="lg">Book Your Session</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* RESULTS */}
      <section className="px-6 py-28 bg-white" id="results">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-center">Realistic Results</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{ title: "$6,800 Europe Trip", text: "Family of four using points and companion fares." }, { title: "$4,200 Hawaii Getaway", text: "Flights + hotels for a couple." }, { title: "$9,500 Asia Business Class", text: "Strategic card bonuses + transfers." }].map((item, i) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardContent className="p-8">
                  <h3 className="font-medium text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Hero
        title="Why The Points Planner"
        subtitle="Strategy over shortcuts. Clarity over confusion."
        bg="/images/couple-planning.jpg"
        cta="Work With Me"
      />
      <section className="px-6 py-24 max-w-4xl mx-auto" id="about">
        <p className="text-lg text-gray-700 mb-6">
          The Points Planner was created to help families and couples travel better without stress, guesswork, or risky tactics.
        </p>
        <p className="text-lg text-gray-700">
          Everything is educational, personalized, and designed to fit real life — not influencer hype.
        </p>
      </section>

      {/* FAQ */}
      <section className="px-6 py-28 bg-white" id="faq">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-14 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div><h4 className="font-medium text-lg">Do you apply for cards for me?</h4><p className="text-gray-600">No. You always apply yourself.</p></div>
            <div><h4 className="font-medium text-lg">Do you guarantee approvals or savings?</h4><p className="text-gray-600">No guarantees. Results vary by profile and goals.</p></div>
            <div><h4 className="font-medium text-lg">Is this beginner‑friendly?</h4><p className="text-gray-600">Yes. Everything is explained clearly and step‑by‑step.</p></div>
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section className="px-6 py-32 text-center bg-gray-900 text-white" id="book">
        <h2 className="text-4xl font-semibold mb-6">Ready to Travel Smarter?</h2>
        <p className="text-lg mb-10">Book your private strategy session and get a clear plan.</p>
        <Button size="lg" variant="secondary">Book Now</Button>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12 text-sm text-gray-500 max-w-6xl mx-auto">
        <p>© The Points Planner</p>
        <p className="mt-2">Educational guidance only. No financial, tax, or legal advice provided.</p>
      </footer>
    </div>
  );
}
