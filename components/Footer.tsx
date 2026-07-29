const cols = [
  { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { heading: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="text-white font-bold text-lg mb-3">Acme</p>
          <p className="text-sm leading-relaxed">
            The modern platform for teams who move fast.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.heading}>
            <p className="text-white text-sm font-semibold mb-4">{col.heading}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800 text-sm text-center">
        © {new Date().getFullYear()} Acme, Inc. All rights reserved.
      </div>
    </footer>
  );
}
