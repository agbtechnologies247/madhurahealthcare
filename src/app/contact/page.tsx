"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pb-24">
      {/* Header Section */}
      <section className="w-full bg-slate-50 py-16 border-b">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200 bg-blue-50">Get in Touch</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">
            Contact Madhura Health Care
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We are here to assist you with all your medical equipment needs. Reach out to us for sales, rentals, and support.
          </p>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Visit Our Store</h3>
                <Card className="border-slate-100 shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="text-blue-600 mt-1">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">Address</div>
                        <p className="text-slate-600 text-sm mt-1">282, Mangalwar Peth, Shivaji Apartment,<br/>Near Kamla Nehru Hospital,<br/>Above Central Bank of India,<br/>Pune, Maharashtra – 411011 India</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                      <div className="text-blue-600 mt-1">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">Contact Numbers</div>
                        <div className="mt-1 flex flex-col gap-1">
                          <a href="tel:+919876543210" className="text-blue-600 text-sm hover:underline">+91 98765 43210</a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                      <div className="text-blue-600 mt-1">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">Email</div>
                        <a href="mailto:info@madhurahealthcare.com" className="text-blue-600 text-sm mt-1 hover:underline">info@madhurahealthcare.com</a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-heading">Location Map</h3>
                <div className="w-full h-[300px] bg-slate-200 rounded-xl overflow-hidden flex items-center justify-center text-slate-500">
                  {/* Google Map iframe would go here */}
                  [ Google Maps Embed ]
                </div>
                <div className="mt-4 flex gap-4 text-sm text-slate-600 bg-blue-50/50 p-4 rounded-lg">
                  <div className="font-medium text-slate-900">🅿️ Parking:</div>
                  <div>Street parking is available near Kamla Nehru Hospital.</div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Send us a Message</h3>
              <Card className="border-slate-100 shadow-xl shadow-blue-900/5">
                <CardContent className="p-8">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="+91 99999 99999" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email (Optional)</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest">I&apos;m interested in</Label>
                      <select id="interest" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                        <option>CPAP / BiPAP Rental</option>
                        <option>Oxygen Concentrator</option>
                        <option>Hospital Bed</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <textarea id="message" rows={4} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="How can we help you?"></textarea>
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
