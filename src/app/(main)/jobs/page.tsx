"use client";

import { useState, useEffect, useMemo } from "react";
import { db } from "@/lib/data";
import { Search, Filter, Briefcase, X } from "lucide-react";
import { motion } from "framer-motion";
import JobCard from "@/components/portal/JobCard";

const DEPARTMENTS = ["All", "Labour", "Health", "Education", "Public Works", "Transport"];
const PROVINCES = ["All", "Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Free State", "Limpopo", "Mpumalanga", "North West", "Northern Cape"];

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");
  const [province, setProvince] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const loadData = async () => {
    const [jobList, saved] = await Promise.all([
      db.Job.list("-created_date", 100),
      db.SavedJob.list("-created_date", 100),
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
    const updated = await db.SavedJob.list("-created_date", 100);
    setSavedJobs(updated);
  };

  const isJobSaved = (jobId) => savedJobs.some((s) => s.job_id === String(jobId));

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch = !searchTerm || job.title.toLowerCase().includes(searchTerm.toLowerCase()) || job.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = department === "All" || job.department === department;
      const matchProv = province === "All" || job.province === province;
      return matchSearch && matchDept && matchProv;
    });
  }, [jobs, searchTerm, department, province]);

  const activeFilters = (department !== "All" ? 1 : 0) + (province !== "All" ? 1 : 0) + (searchTerm ? 1 : 0);

  const clearFilters = () => { setSearchTerm(""); setDepartment("All"); setProvince("All"); };

  return (
    <div>
      <section className="relative h-48 sm:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gov-green-dark/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white gov-text-shadow">Current Job Vacancies</h1>
            <p className="text-gov-gold text-sm sm:text-base mt-2">Browse and apply for the latest government opportunities</p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input type="text" placeholder="Search by job title or location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green focus:border-transparent" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-2 px-4 py-3 bg-gov-green text-white rounded-lg font-medium text-sm hover:bg-gov-green-dark transition-colors shrink-0">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
              {activeFilters > 0 && <span className="w-5 h-5 rounded-full bg-gov-gold text-gov-green-dark text-xs font-bold flex items-center justify-center">{activeFilters}</span>}
            </button>
          </div>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-4 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Department</label>
                  <select value={department} onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green">
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d === "All" ? "All Departments" : `Department of ${d}`}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Province</label>
                  <select value={province} onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green">
                    {PROVINCES.map((p) => <option key={p} value={p}>{p === "All" ? "All Provinces" : p}</option>)}
                  </select>
                </div>
              </div>
              {activeFilters > 0 && (
                <button onClick={clearFilters} className="mt-3 inline-flex items-center gap-1 text-sm text-gov-green hover:text-gov-green-dark font-medium">
                  <X className="w-4 h-4" /> Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS.map((d) => (
            <button key={d} onClick={() => setDepartment(d)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${department === d ? "bg-gov-green text-white" : "bg-white text-gov-neutral border border-gray-200 hover:border-gov-green hover:text-gov-green"}`}>
              {d === "All" ? "All Departments" : d}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm text-muted-foreground mb-5">Showing <span className="font-medium text-foreground">{filtered.length}</span> vacancies</p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-lg p-5 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
                <div className="h-9 bg-gray-200 rounded w-28" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg">
            <Briefcase className="w-14 h-14 text-gray-300 mx-auto mb-4" />
            <h3 className="font-heading font-bold text-lg text-foreground mb-1">No vacancies found</h3>
            <p className="text-muted-foreground text-sm">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} saved={isJobSaved(job.id)} onToggleSave={toggleSave} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
