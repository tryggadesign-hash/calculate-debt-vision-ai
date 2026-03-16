function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#070A12] text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <span className="text-lg font-semibold tracking-tight">Calculate</span>
            <p className="text-sm text-slate-500 mt-3 leading-relaxed">
              Samlar alla dina skulder och inkassokrav på ett säkert ställe.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">Funktioner</h3>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Skuldöversikt</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">AI-assistent</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Betalningsalternativ</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Påminnelser</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">Företag</h3>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Om oss</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Kontakt</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Karriär</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Integritetspolicy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">Socialt</h3>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Twitter</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">LinkedIn</a></li>
              <li><a href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">&copy; 2025 Calculate. Alla rättigheter förbehållna.</p>
          <div className="flex gap-6 text-xs text-slate-600">
            <a href="#" className="hover:text-slate-400 transition-colors duration-200 cursor-pointer">Villkor</a>
            <a href="#" className="hover:text-slate-400 transition-colors duration-200 cursor-pointer">Integritet</a>
            <a href="#" className="hover:text-slate-400 transition-colors duration-200 cursor-pointer">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
