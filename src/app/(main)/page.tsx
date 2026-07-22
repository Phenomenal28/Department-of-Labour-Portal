"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { db } from "@/lib/data";
import { Search, FileText, Phone, ChevronRight, Briefcase, Users, Award } from "lucide-react";
import { motion } from "framer-motion";
import JobCard from "@/components/portal/JobCard";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);

  const loadData = async () => {
    const [jobList, saved] = await Promise.all([
      db.Job.list("-created_date", 6),
      db.SavedJob.list("-created_date", 50),
    ]);
    setJobs(jobList);
    setSavedJobs(saved);
    setLoading(false);
  };

  // Standard one-time data load on mount; safe despite the React Compiler's stricter effect rule.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
  }, []);

  const toggleSave = async (job) => {
    const existing = savedJobs.find((s) => s.job_id === String(job.id));
    if (existing) {
      await db.SavedJob.delete(existing.id);
    } else {
      await db.SavedJob.create({
        job_id: String(job.id),
        job_title: job.title,
        department: job.department,
        closing_date: job.closing_date,
      });
    }
    const updated = await db.SavedJob.list("-created_date", 50);
    setSavedJobs(updated);
  };

  const isJobSaved = (jobId) => savedJobs.some((s) => s.job_id === String(jobId));

  const quickActions = [
    { icon: Search, title: "Search Jobs", desc: "Browse available positions", link: "/jobs" },
    { icon: FileText, title: "How to Apply", desc: "Step-by-step application guide", link: "/about" },
    { icon: Phone, title: "Fraud Hotline", desc: "Report fraud: 0800 701 701", link: "/contact" },
  ];

  const stats = [
    { icon: Briefcase, value: "200+", label: "Active Vacancies" },
    { icon: Users, value: "50K+", label: "Applications Received" },
    { icon: Award, value: "9", label: "Provincial Offices" },
  ];

  return (
    <div>
      <section className="relative h-[420px] sm:h-[480px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-gov-green-dark/90 via-gov-green-dark/70 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-xl">
            <h1 className="font-heading text-3xl sm:text-5xl font-black text-white leading-tight gov-text-shadow mb-4">
              Find Your Next Opportunity
            </h1>
            <p className="text-gov-gold text-base sm:text-lg font-medium mb-8">
              Explore the latest government job openings across South Africa
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/jobs" className="inline-flex items-center gap-2 px-6 py-3 bg-gov-gold text-gov-green-dark font-bold rounded hover:bg-gov-gold-dark transition-colors text-sm">
                View Jobs <ChevronRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 text-white font-medium rounded border border-white/30 hover:bg-white/25 transition-colors text-sm">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action, i) => (
            <motion.div key={action.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link href={action.link} className="flex items-center gap-4 p-5 bg-white rounded-lg shadow-md hover:shadow-lg transition-all group border border-gray-100">
                <div className="w-12 h-12 rounded-full gov-gradient flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <action.icon className="w-5 h-5 text-gov-gold" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-gov-green-dark text-sm">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="gov-gradient rounded-xl p-6">
          <div className="grid grid-cols-3 divide-x divide-white/20">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center px-2 sm:px-4">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gov-gold mb-2" />
                <span className="text-2xl sm:text-3xl font-black text-white font-heading">{stat.value}</span>
                <span className="text-[11px] sm:text-xs text-white/70 mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gov-green-dark">Featured Job Listings</h2>
            <p className="text-muted-foreground text-sm mt-1">Apply Today for the Latest Vacancies</p>
          </div>
          <Link href="/jobs" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-gov-green hover:text-gov-green-dark transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg p-5 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
                <div className="h-9 bg-gray-200 rounded w-28" />
              </div>
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-muted-foreground">No job listings available at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} saved={isJobSaved(job.id)} onToggleSave={toggleSave} />
            ))}
          </div>
        )}

        <div className="text-center mt-8 sm:hidden">
          <Link href="/jobs" className="inline-flex items-center gap-1 px-6 py-3 bg-gov-green text-white font-medium rounded text-sm hover:bg-gov-green-dark transition-colors">
            View All Jobs <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <div className="flex h-2">
        <div className="flex-1 bg-gov-green" />
        <div className="flex-1 bg-gov-gold" />
        <div className="flex-1 bg-red-600" />
        <div className="flex-1 bg-blue-700" />
        <div className="flex-1 bg-black" />
        <div className="flex-1 bg-white" />
      </div>
    </div>
  );
}
