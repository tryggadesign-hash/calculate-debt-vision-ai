import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, Lock, MessageCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#5b0567] to-[#b57676] text-white">
        <div className="container mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Få kontroll över dina skulder</h1>
              <p className="text-xl mb-8">RoGo samlar alla dina skulder och inkassokrav på ett säkert ställe med AI-stöd.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-white text-purple-900 hover:bg-gray-100 px-8 py-6 text-lg">
                  <NavLink to="/app/dashboard">Prova Demo</NavLink>
                </Button>
                <Button asChild variant="outline" className="border-white text-purple-900 hover:bg-purple-700 hover:text-white px-8 py-6 text-lg">
                  <NavLink to="#">Läs mer</NavLink>
                </Button>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden transform md:rotate-2 transition-all hover:rotate-0">
                <img 
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=600&q=80" 
                  alt="RoGo App Interface" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Problem som RoGo löser</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Splittrade fakturor</h3>
                <p className="text-gray-600">Sluta jonglera fakturor och inkassokrav från olika håll.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Saknad översikt</h3>
                <p className="text-gray-600">Få en tydlig överblick över alla dina ekonomiska åtaganden på ett ställe.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Ekonomisk stress</h3>
                <p className="text-gray-600">Minska ångest med påminnelser och tillgängliga betalalternativ.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Kärnfunktioner</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <Lock className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Säker inloggning med BankID</h3>
                <p className="text-gray-600">Få tillgång till din ekonomiska information säkert med BankID.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Fullständig skuldöversikt</h3>
                <p className="text-gray-600">Se alla dina skulder och inkassokrav i en organiserad dashboard.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Påminnelser i tid</h3>
                <p className="text-gray-600">Få notiser före förfallodatum för att undvika avgifter och anmärkningar.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <MessageCircle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">AI-stödd assistent</h3>
                <p className="text-gray-600">Få svar på dina skuldfrågor och personlig vägledning.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Betalningsalternativ</h3>
                <p className="text-gray-600">Begär uppskov, delbetalningar eller juridisk rådgivning.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <CheckCircle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Tydlig statusöversikt</h3>
                <p className="text-gray-600">Följ dina skulder enkelt med visuella indikatorer och statusuppdateringar.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-[#ffeffe]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Vad säger användarna?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"RoGo har gett mig sinnesro. Jag missar inte längre några betalningar och har koll på min ekonomi."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">S</div>
                  <div>
                    <p className="font-medium">Sarah J.</p>
                    <p className="text-sm text-gray-500">RoGo-användare</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"AI-assistenten hjälpte mig förstå mitt inkassokrav och förhandla en realistisk betalningsplan."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">M</div>
                  <div>
                    <p className="font-medium">Marcus T.</p>
                    <p className="text-sm text-gray-500">RoGo-användare</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"Innan RoGo var jag överväldigad av alla fakturor. Nu är allt organiserat på ett ställe."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">A</div>
                  <div>
                    <p className="font-medium">Anna L.</p>
                    <p className="text-sm text-gray-500">RoGo-användare</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#5b0567] to-[#b57676] text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Redo att ta kontroll över din ekonomiska framtid?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Gå med i tusentals användare som förenklat sin skuldförvaltning med RoGos säkra plattform.</p>
          <Button asChild className="bg-white text-purple-900 hover:bg-gray-100 px-8 py-6 text-lg inline-flex items-center">
            <NavLink to="/app/dashboard">
              Kom igång nu
              <ArrowRight className="ml-2" />
            </NavLink>
          </Button>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default Index;
