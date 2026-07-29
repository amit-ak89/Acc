import Card from "./Card";

const features = [
  { icon: "⚡", title: "Instant Deploys", desc: "Push to main and go live in seconds with zero-downtime deployments." },
  { icon: "🔒", title: "Built-in Security", desc: "Automatic HTTPS, secret scanning, and role-based access out of the box." },
  { icon: "📊", title: "Real-time Analytics", desc: "Monitor performance, errors, and usage from a single dashboard." },
  { icon: "🔁", title: "CI/CD Pipelines", desc: "Automated testing and delivery pipelines that just work." },
  { icon: "🌍", title: "Global Edge Network", desc: "Serve users from 50+ edge locations with sub-50ms latency." },
  { icon: "🧩", title: "Integrations", desc: "Connect with GitHub, Slack, Datadog, and 100+ tools you already use." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Everything your team needs</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            One platform to build, deploy, and scale — no duct tape required.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title}>
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
