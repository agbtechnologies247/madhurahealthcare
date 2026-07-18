"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeroVideo } from "./hero-video";

export function HomeHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="w-full relative overflow-hidden bg-slate-900 pt-20 pb-28 lg:pt-28 lg:pb-40 min-h-[90vh] flex items-center">
      <HeroVideo />
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/95 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="flex gap-3 mb-6">
            <Badge variant="outline" className="hidden sm:inline-flex text-green-200 border-green-400/50 bg-green-900/50 backdrop-blur-md py-1.5 px-4">
              24/7 Emergency Support
            </Badge>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight font-heading text-white leading-[1.1] mb-6">
            Excellence in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Healthcare Solutions
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            Madhura Health Care provides premium respiratory devices, hospital furniture, and home care equipment in Pune. Empowering patients with technology and compassion.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 h-14 rounded-full text-lg shadow-lg shadow-blue-600/30 w-full sm:w-auto group">
              Book Appointment
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Button>
            <Link href="/products" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full h-14 rounded-full px-8 text-lg border-slate-400 text-slate-200 hover:text-slate-900 hover:bg-white backdrop-blur-sm transition-all">
                Explore Products
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 w-full border-t border-slate-700/50 pt-10">
            {[
              { label: "Happy Patients", value: "10k+" },
              { label: "Products", value: "500+" },
              { label: "Years Experience", value: "10+" },
              { label: "Expert Doctors", value: "50+" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm md:text-base font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-400 z-10"
      >
        <span className="text-xs uppercase tracking-widest mb-2 font-semibold">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-slate-700 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-blue-500 absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
