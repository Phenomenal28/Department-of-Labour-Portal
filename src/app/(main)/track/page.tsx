"use client";

import { useState } from "react";
import { db } from "@/lib/data";
import { Search, CheckCircle2, Clock, FileText, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import moment from "moment";

const STATUS_CONFIG = {
  Received: { icon: FileText, color: "text-blue-600", bg: "bg-blue-50", label: "Application Received" },
  "Under Review": { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50", label: "Under Review" },
  Shortlisted: { icon: CheckCircle2, color: "text-gov-green", bg: "bg-green-50", label: "Shortlisted" },
  Interview: { icon: CheckCircle2, color: "text-purple-600", bg: "bg-purple-50", label: "Interview Scheduled" },
  Rejected: { icon: AlertCircle, color: "text-red-600", bg: "bg-red-50", label: "Not Shortlisted" },
};

export default function TrackApplication() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [searching, setSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async () => {
    if (!code.trim()) return;
    setSearching(true);
    setNotFound(false);
    setResult(null);
    const apps = await db.Application.filter({ tracking_code: code.trim().toUpperCase() });
    if (apps.length > 0) {
      setResult(apps[0]);
    } else {
      setNotFound(true);
    }
    setSearching(false);
  };

  return (
    <div>
      <section className="relative h-40 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gov-green-dark/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white gov-text-shadow">Track Your Application</h1>
          <p className="text-gov-gold text-sm mt-1">Enter your tracking code to check your application status</p>
        </div>
      </section>

      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex gap-3">
            <input type="text" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter tracking code (e.g. DEL-XXXXX)"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green font-mono uppercase" />
            <button onClick={handleSearch} disabled={searching}
              className="px-5 py-3 bg-gov-green text-white rounded-lg font-medium text-sm hover:bg-gov-green-dark transition-colors disabled:opacity-50 shrink-0">
              {searching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            </button>
          </div>

          {notFound && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center py-8">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="font-medium text-foreground">No application found</p>
              <p className="text-muted-foreground text-sm mt-1">Please check your tracking code and try again.</p>
            </motion.div>
          )}

          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
              <div className="border border-gray-100 rounded-lg divide-y divide-gray-100">
                <div className="p-4">
                  <p className="text-xs text-muted-foreground">Job Applied For</p>
                  <p className="font-heading font-bold text-gov-green-dark">{result.job_title}</p>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground">Applicant</p>
                  <p className="text-sm font-medium">{result.full_name}</p>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground">Date Submitted</p>
                  <p className="text-sm">{moment(result.created_date).format("D MMMM YYYY, HH:mm")}</p>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-2">Status</p>
                  {(() => {
                    const cfg = STATUS_CONFIG[result.status] || STATUS_CONFIG.Received;
                    return (
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${cfg.bg}`}>
                        <cfg.icon className={`w-4 h-4 ${cfg.color}`} />
                        <span className={`text-sm font-medium ${cfg.color}`}>{cfg.label}</span>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
