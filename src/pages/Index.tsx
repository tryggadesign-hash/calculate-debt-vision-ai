import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  BarChart3,
  Bell,
  MessageSquare,
  CreditCard,
  CheckCircle2,
  ChevronRight,
  Star
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0E1A] text-white">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0A0E1A]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">Calculate</span>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors duration-200 cursor-pointer">Funktioner</a>
            <a href="#testimonials" className="hover:text-white transition-colors duration-200 cursor-pointer">Omdömen</a>
          </div>
          <Button asChild size="sm" className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-5 cursor-pointer">
            <NavLink to="/app/dashboard">Logga in</NavLink>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            AI-driven skuldhantering
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Få kontroll över
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              dina skulder
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Calculate samlar alla dina skulder och inkassokrav på ett ställe, med AI-stöd som hjälper dig ta smarta beslut.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8 h-12 text-base cursor-pointer">
              <NavLink to="/app/dashboard">
                Kom igång gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </NavLink>
            </Button>
            <Button asChild variant="ghost" size="lg" className="text-slate-400 hover:text-white hover:bg-white/5 h-12 text-base cursor-pointer">
              <a href="#features">
                Se funktioner
                <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/[0.06] bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-white">10k+</p>
            <p className="text-sm text-slate-500 mt-1">Användare</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-white">50M kr</p>
            <p className="text-sm text-slate-500 mt-1">Hanterade skulder</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-white">98%</p>
            <p className="text-sm text-slate-500 mt-1">Nöjda kunder</p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium text-blue-400 mb-3 text-center">Problemet</p>
          <h2 className="text-3xl font-bold text-center mb-4">Skulder ska inte styra ditt liv</h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
            De flesta hanterar sina skulder med kalkylblad, påminnelselappar och stress. Det finns ett bättre sätt.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Splittrade fakturor",
                desc: "Fakturor och inkassokrav sprids över brev, mail och appar utan samlad överblick.",
              },
              {
                title: "Saknad översikt",
                desc: "Utan en tydlig bild är det omöjligt att veta vad som är mest brådskande att betala.",
              },
              {
                title: "Ekonomisk stress",
                desc: "Osäkerhet kring skulder leder till ångest och sämre ekonomiska beslut.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-white/[0.12] transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-white/[0.02] border-y border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium text-blue-400 mb-3 text-center">Funktioner</p>
          <h2 className="text-3xl font-bold text-center mb-4">Allt du behöver, inget du inte behöver</h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
            Enkla verktyg som ger dig full kontroll. Säkert, smart och byggt för verkliga situationer.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "BankID-inloggning",
                desc: "Säker autentisering med BankID. Dina data är skyddade.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
              },
              {
                icon: BarChart3,
                title: "Skuldöversikt",
                desc: "Se alla skulder i en tydlig dashboard med status och förfallodatum.",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
              },
              {
                icon: Bell,
                title: "Smarta påminnelser",
                desc: "Automatiska notiser före förfallodatum så du aldrig missar en betalning.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
              },
              {
                icon: MessageSquare,
                title: "AI-assistent",
                desc: "Ställ frågor om dina skulder och få personlig vägledning direkt.",
                color: "text-purple-400",
                bg: "bg-purple-500/10",
              },
              {
                icon: CreditCard,
                title: "Betalningsalternativ",
                desc: "Begär uppskov, delbetalningar eller hitta rätt hjälp.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
              },
              {
                icon: CheckCircle2,
                title: "Statusöversikt",
                desc: "Följ varje skuld med visuella indikatorer: betald, pågående eller förfallen.",
                color: "text-rose-400",
                bg: "bg-rose-500/10",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group rounded-xl border border-white/[0.06] bg-[#0A0E1A] p-6 hover:border-white/[0.12] transition-colors duration-200 cursor-default"
              >
                <div className={`w-10 h-10 rounded-lg ${feature.bg} flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <h3 className="text-base font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium text-blue-400 mb-3 text-center">Omdömen</p>
          <h2 className="text-3xl font-bold text-center mb-16">Vad våra användare säger</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Calculate har gett mig sinnesro. Jag missar inte längre några betalningar och har koll på min ekonomi.",
                name: "Sarah J.",
                role: "Privatperson",
              },
              {
                quote: "AI-assistenten hjälpte mig förstå mitt inkassokrav och förhandla en realistisk betalningsplan.",
                name: "Marcus T.",
                role: "Egenföretagare",
              },
              {
                quote: "Innan Calculate var jag överväldigad av alla fakturor. Nu är allt organiserat på ett ställe.",
                name: "Anna L.",
                role: "Student",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-2xl border border-white/[0.06] bg-gradient-to-b from-blue-500/[0.08] to-transparent p-12 md:p-16">
            <h2 className="text-3xl font-bold mb-4">Redo att ta kontroll?</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Gå med tusentals användare som redan förändrat sin ekonomiska vardag med Calculate.
            </p>
            <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8 h-12 text-base cursor-pointer">
              <NavLink to="/app/dashboard">
                Kom igång gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </NavLink>
            </Button>
            <p className="text-xs text-slate-500 mt-4">Ingen kreditkort krävs. Gratis att börja.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
