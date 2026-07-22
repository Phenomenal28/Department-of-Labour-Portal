"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const CONTACTS = [
  { icon: Phone, title: "Fraud Hotline", detail: "0800 701 701", desc: "Report any fraudulent activities" },
  { icon: Phone, title: "Call Centre", detail: "0860 843 843", desc: "General enquiries" },
  { icon: Mail, title: "Email", detail: "info@labour.gov.za", desc: "Send us an email" },
  { icon: MapPin, title: "Head Office", detail: "Laboria House, 215 Francis Baard St, Pretoria", desc: "Visiting hours: Mon-Fri 08:00-16:00" },
];

const OFFICES = [
  { province: "Gauteng", city: "Johannesburg", address: "77 De Korte Street, Braamfontein", phone: "011 123 4567" },
  { province: "Western Cape", city: "Cape Town", address: "10 Orange Street, Zonnebloem", phone: "021 456 7890" },
  { province: "KwaZulu-Natal", city: "Durban", address: "191 John Ross House, Victoria Embankment", phone: "031 789 0123" },
  { province: "Eastern Cape", city: "East London", address: "3 Phillip Frame Road, Chiselhurst", phone: "043 234 5678" },
  { province: "Free State", city: "Bloemfontein", address: "42 Victoria Road, Westdene", phone: "051 345 6789" },
  { province: "Limpopo", city: "Polokwane", address: "72 Landros Mare Street", phone: "015 456 7890" },
];

export default function Contact() {
  return (
    <div>
      <section className="relative h-48 sm:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gov-green-dark/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white gov-text-shadow">Contact Us</h1>
          <p className="text-gov-gold text-sm sm:text-base mt-2">Get in touch with the Department of Employment &amp; Labour</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACTS.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-5 shadow-sm flex items-start gap-3">
              <div className="w-10 h-10 rounded-full gov-gradient flex items-center justify-center shrink-0">
                <c.icon className="w-5 h-5 text-gov-gold" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-gov-green-dark">{c.title}</h3>
                <p className="text-sm font-medium text-foreground mt-0.5">{c.detail}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-heading text-xl font-bold text-gov-green-dark mb-6">Provincial Offices</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OFFICES.map((office) => (
            <div key={office.province} className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-heading font-bold text-sm text-gov-green-dark">{office.province}</h3>
              <p className="text-xs font-medium text-foreground mt-1">{office.city}</p>
              <p className="text-xs text-muted-foreground mt-1">{office.address}</p>
              <p className="text-xs text-muted-foreground mt-1">{office.phone}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
