import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "About Us | Madhura Health Care",
  description: "Learn about Madhura Health Care, Pune's trusted supplier of CPAP, BiPAP, oxygen concentrators and hospital equipment. Serving 5000+ patients since 2014.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pb-24">
      {/* Header Section */}
      <section className="w-full bg-slate-50 py-20 border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200 bg-blue-50">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-6">
              Pune&apos;s Most Trusted Healthcare Partner
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Since 2014, Madhura Health Care has been dedicated to improving the quality of life for patients across Pune and Maharashtra. As an authorized partner for global leaders like ResMed and Philips, we deliver premium respiratory and surgical care equipment with unmatched reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2014", label: "Year Established" },
              { value: "5000+", label: "Happy Patients" },
              { value: "50+", label: "Hospital Partners" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold font-heading text-slate-900">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                We believe that every patient deserves access to the best medical equipment in the comfort of their home. Our mission is to bridge the gap between hospital-grade care and home care by providing top-tier equipment for rent and purchase.
              </p>
              <h2 className="text-3xl font-bold font-heading text-slate-900 pt-6">Why Choose Us?</h2>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-start">
                  <span className="mr-3 text-green-500">✓</span>
                  <span><strong>Authorised Partners:</strong> Genuine equipment from ResMed, Philips, and BMC.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-green-500">✓</span>
                  <span><strong>Expert Guidance:</strong> Our trained professionals help you select and set up the right equipment.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-green-500">✓</span>
                  <span><strong>Flexible Options:</strong> Easy rental plans for short-term recovery or outright purchase for long-term care.</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center">
                <span className="text-slate-400">Clinic Image Placeholder</span>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    ★
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">4.9/5 Rating</div>
                    <div className="text-sm text-slate-500">Based on Google Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
