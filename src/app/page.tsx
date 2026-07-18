import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

import { HomeHero } from "@/components/home-hero";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* Animated Hero Section */}
      <HomeHero />

      {/* Services/Products Section */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900">Our Core Products</h2>
            <p className="text-slate-500 mt-4 max-w-xl">State-of-the-art medical equipment for hospital and home care.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: 'CPAP & BiPAP Machines', slug: 'cpap-machines' },
              { name: 'Oxygen Concentrators', slug: 'oxygen-concentrators' },
              { name: 'Hospital Beds', slug: 'hospital-beds' },
              { name: 'Orthopaedic Supports', slug: 'orthopaedic-supports' },
              { name: 'Wheelchairs', slug: 'wheelchairs' }
            ].map((item, i) => (
              <Card key={i} className="group overflow-hidden border-slate-100 hover:shadow-xl transition-all duration-300 rounded-2xl bg-white/50 backdrop-blur-sm flex flex-col">
                <CardContent className="p-8 flex flex-col flex-1">
                  <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-900">{item.name}</h3>
                  <p className="text-slate-600 text-sm mb-6 flex-1">High quality equipment available for both purchase and long-term rental.</p>
                  <Link href={`/products/${item.slug}`} className="mt-auto">
                    <Button variant="link" className="p-0 h-auto text-blue-600 font-medium group-hover:text-blue-700">
                      Explore Category &rarr;
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer Area */}
      <footer className="w-full bg-slate-900 text-slate-200 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Madhura Health Care</h3>
              <p className="text-slate-400 text-sm">282, Mangalwar Peth, Shivaji Apartment, Near Kamla Nehru Hospital, Above Central Bank of India, Pune, Maharashtra – 411011 India</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <p className="text-slate-400 text-sm">Emergency: +91 98765 43210</p>
              <p className="text-slate-400 text-sm mt-2">info@madhurahealthcare.com</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
