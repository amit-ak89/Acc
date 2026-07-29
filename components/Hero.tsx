export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-brand-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold tracking-wide uppercase">
          Now in public beta
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Build faster,{" "}
          <span className="text-brand-600">ship smarter</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Acme gives your team the tools to move from idea to production in record time — without the chaos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors"
          >
            Start for free
          </a>
          <a
            href="#features"
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            See how it works →
          </a>
        </div>

        {/* Dashboard mockup */}
        <div className="mt-16 rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="grid grid-cols-3 gap-4 p-6">
            {["Deployments", "Uptime", "Requests"].map((label, i) => (
              <div key={label} className="rounded-xl bg-gray-50 p-4 text-left">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-2xl font-bold text-gray-800">
                  {["1,284", "99.9%", "4.2M"][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
