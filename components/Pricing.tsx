import Card from "./Card";

const plans = [
  {
    name: "Starter",
    price: "$0",
    desc: "Perfect for side projects and solo devs.",
    features: ["3 projects", "1 team member", "100GB bandwidth", "Community support"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    desc: "For growing teams shipping fast.",
    features: ["Unlimited projects", "10 team members", "1TB bandwidth", "Priority support", "Advanced analytics"],
    cta: "Start trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large-scale, mission-critical workloads.",
    features: ["Unlimited everything", "SSO & SAML", "SLA guarantee", "Dedicated support", "Custom contracts"],
    cta: "Contact sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-500">No hidden fees. Cancel anytime.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 items-start">
          {plans.map((p) => (
            <Card
              key={p.name}
              className={p.highlight ? "border-brand-500 ring-2 ring-brand-500 relative" : ""}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold">
                  Most popular
                </span>
              )}
              <p className="text-sm font-semibold text-gray-500 mb-1">{p.name}</p>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">
                {p.price}
                {p.price !== "Custom" && <span className="text-base font-normal text-gray-400">/mo</span>}
              </p>
              <p className="text-sm text-gray-400 mb-6">{p.desc}</p>
              <ul className="space-y-2 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  p.highlight
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {p.cta}
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
