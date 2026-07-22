"use client";

import { Shield, Target, Eye, Users, Award, FileText, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  const values = [
    { icon: Shield, title: "Integrity", desc: "Upholding transparency and accountability in all employment practices." },
    { icon: Target, title: "Service Excellence", desc: "Delivering quality public services to all South Africans." },
    { icon: Eye, title: "Equity", desc: "Promoting equal employment opportunities regardless of background." },
    { icon: Users, title: "Ubuntu", desc: "Building a caring, human-centered workplace for all." },
  ];

  return (
    <div>
      <section className="relative h-48 sm:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gov-green-dark/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white gov-text-shadow">About Us</h1>
          <p className="text-gov-gold text-sm sm:text-base mt-2">Department of Employment &amp; Labour</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-gov-green-dark mb-4">Our Mandate</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                The Department of Employment and Labour aims to regulate the labour market through policies and programmes developed in consultation with social partners. These programmes promote economic growth, employment creation, and decent working conditions.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We are committed to creating a conducive working environment where every worker is treated with dignity and afforded equal opportunities, regardless of race, gender, or disability status.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-gov-green-dark mb-6">Our Values</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <motion.div key={v.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="flex gap-3 p-4 bg-gov-cream rounded-lg">
                    <v.icon className="w-6 h-6 text-gov-green shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-bold text-sm text-gov-green-dark">{v.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{v.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-gov-gold" /> How to Apply</h3>
              <ol className="space-y-3">
                {["Browse available vacancies on the Jobs page.", "Review the job requirements and responsibilities.", "Click 'Apply Now' on an active vacancy.",
                  "Complete the Z83 application form (all 4 steps).", "Accept the declaration and submit.", "Save your tracking code for status updates."].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-gov-green text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
              <Link href="/jobs" className="inline-flex items-center gap-1 mt-5 text-sm font-medium text-gov-green hover:text-gov-green-dark">
                View Open Vacancies <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-gov-gold" /> Employment Equity</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Department is an equal opportunity employer. Preference will be given to candidates whose appointment will promote representivity in terms of race, gender, and disability. People with disabilities are encouraged to apply.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
