"use client";

import { useState, useEffect } from "react";
import { db, type Job, type Application } from "@/lib/data";
import { Briefcase, Clock, FileText, Plus, Settings, BarChart3, X, Loader2, Shield, LogIn } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import moment from "moment";

const EMPTY_JOB = {
  title: "", department: "Labour", location: "", province: "Gauteng",
  salary_range: "", reference_number: "", closing_date: "",
  description: "", responsibilities: "", requirements: "",
  enquiries_contact: "", employment_type: "Permanent", level: "", status: "Active",
};

export default function Admin() {
  const { toast } = useToast();
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [editing, setEditing] = useState<string | null>(null);
  const [jobForm, setJobForm] = useState({ ...EMPTY_JOB });
  const [saving, setSaving] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.username === "admin" && loginForm.password === "admin123") {
      setLoggedIn(true);
      setLoginError("");
      setLoading(true);
    } else {
      setLoginError("Invalid credentials. Use admin / admin123");
    }
  };

  const loadData = async () => {
    const [j, a] = await Promise.all([
      db.Job.list("-created_date", 100),
      db.Application.list("-created_date", 100),
    ]);
    setJobs(j);
    setApplications(a);
    setLoading(false);
  };

  // Standard one-time data load when auth state flips to logged-in; safe despite the React Compiler's stricter effect rule.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (loggedIn) loadData(); }, [loggedIn]);

  const activeJobs = jobs.filter((j) => moment(j.closing_date).isSameOrAfter(moment(), "day"));
  const expiredJobs = jobs.filter((j) => moment(j.closing_date).isBefore(moment(), "day"));

  const openEditor = (job) => {
    if (job) {
      setEditing(job.id);
      setJobForm({
        title: job.title || "", department: job.department || "Labour", location: job.location || "",
        province: job.province || "Gauteng", salary_range: job.salary_range || "",
        reference_number: job.reference_number || "", closing_date: job.closing_date || "",
        description: job.description || "", responsibilities: job.responsibilities || "",
        requirements: job.requirements || "", enquiries_contact: job.enquiries_contact || "",
        employment_type: job.employment_type || "Permanent", level: job.level || "", status: job.status || "Active",
      });
    } else {
      setEditing("new");
      setJobForm({ ...EMPTY_JOB });
    }
    setTab("editor");
  };

  const saveJob = async () => {
    if (!jobForm.title || !jobForm.closing_date || !jobForm.description) {
      toast({ title: "Missing Fields", description: "Title, closing date, and description are required.", variant: "destructive" });
      return;
    }
    setSaving(true);
    if (editing === "new") {
      await db.Job.create(jobForm);
      toast({ title: "Job Created", description: `"${jobForm.title}" has been published.` });
    } else {
      await db.Job.update(editing, jobForm);
      toast({ title: "Job Updated", description: `"${jobForm.title}" has been updated.` });
    }
    setSaving(false);
    setTab("manage");
    await loadData();
  };

  const deleteJob = async (job) => {
    if (!confirm(`Delete "${job.title}"? This cannot be undone.`)) return;
    await db.Job.delete(job.id);
    toast({ title: "Job Deleted", description: `"${job.title}" has been removed.` });
    await loadData();
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-gov-cream flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="gov-gradient p-6 text-center">
              <Shield className="w-10 h-10 text-gov-gold mx-auto mb-3" />
              <h1 className="font-heading text-xl font-bold text-white">Admin Portal</h1>
              <p className="text-white/70 text-xs mt-1">Department of Employment &amp; Labour</p>
            </div>
            <form onSubmit={handleLogin} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">Username</label>
                <input value={loginForm.username} onChange={(e) => setLoginForm(p => ({ ...p, username: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="Enter username" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Password</label>
                <input type="password" value={loginForm.password} onChange={(e) => setLoginForm(p => ({ ...p, password: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="Enter password" />
              </div>
              {loginError && <p className="text-red-500 text-xs bg-red-50 p-2 rounded">{loginError}</p>}
              <button type="submit" className="w-full py-3 bg-gov-green text-white font-bold rounded-lg text-sm hover:bg-gov-green-dark transition-colors flex items-center justify-center gap-2">
                <LogIn className="w-4 h-4" /> Sign In
              </button>
              <p className="text-xs text-muted-foreground text-center">Demo: admin / admin123</p>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div>
      <section className="gov-gradient py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-white/70 text-xs mt-1">Welcome, Administrator</p>
            </div>
            <button onClick={() => setLoggedIn(false)}
              className="px-4 py-2 text-sm text-white/80 hover:text-white border border-white/30 rounded hover:bg-white/10 transition-colors">Sign Out</button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard icon={Briefcase} label="Active Jobs" value={activeJobs.length} color="bg-gov-green" />
          <StatCard icon={Clock} label="Expired Jobs" value={expiredJobs.length} color="bg-gov-gold-dark" />
          <StatCard icon={FileText} label="Applications Received" value={applications.length} color="bg-blue-600" />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "dashboard", label: "Overview", icon: BarChart3 },
            { id: "manage", label: "Manage Jobs", icon: Settings },
            { id: "applications", label: "Applications", icon: FileText },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? "bg-gov-green text-white" : "bg-white text-foreground border border-gray-200 hover:border-gov-green"}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-gov-green" /></div>
        ) : (
          <>
            {tab === "dashboard" && <DashboardTab jobs={jobs} applications={applications} />}
            {tab === "manage" && <ManageTab jobs={jobs} onAdd={() => openEditor(null)} onEdit={openEditor} onDelete={deleteJob} />}
            {tab === "editor" && <EditorTab editing={editing} jobForm={jobForm} setJobForm={setJobForm} saving={saving} onSave={saveJob} onCancel={() => setTab("manage")} />}
            {tab === "applications" && <ApplicationsTab applications={applications} />}
          </>
        )}
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}><Icon className="w-6 h-6 text-white" /></div>
      <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-2xl font-black font-heading text-foreground">{value}</p></div>
    </div>
  );
}

function DashboardTab({ jobs, applications }: { jobs: Job[]; applications: Application[] }) {
  const deptCounts: Record<string, number> = {};
  jobs.forEach((j) => { deptCounts[j.department] = (deptCounts[j.department] || 0) + 1; });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-4">Jobs by Department</h3>
        <div className="space-y-3">
          {Object.entries(deptCounts).map(([dept, count]) => (
            <div key={dept} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Dept. of {dept}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gov-green rounded-full" style={{ width: `${Math.min((count as number / Math.max(jobs.length, 1)) * 100, 100)}%` }} />
                </div>
                <span className="text-sm font-bold text-foreground w-6 text-right">{count as number}</span>
              </div>
            </div>
          ))}
          {Object.keys(deptCounts).length === 0 && <p className="text-sm text-muted-foreground">No jobs yet.</p>}
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-4">Recent Applications</h3>
        <div className="space-y-3">
          {applications.slice(0, 5).map((app) => (
            <div key={app.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div><p className="text-sm font-medium text-foreground">{app.full_name}</p><p className="text-xs text-muted-foreground">{app.job_title}</p></div>
              <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">{app.status}</span>
            </div>
          ))}
          {applications.length === 0 && <p className="text-sm text-muted-foreground">No applications yet.</p>}
        </div>
      </div>
    </div>
  );
}

function ManageTab({ jobs, onAdd, onEdit, onDelete }: { jobs: Job[]; onAdd: () => void; onEdit: (job: Job) => void; onDelete: (job: Job) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-muted-foreground">{jobs.length} total jobs</p>
        <button onClick={onAdd} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gov-gold text-gov-green-dark font-bold text-sm rounded-lg hover:bg-gov-gold-dark transition-colors">
          <Plus className="w-4 h-4" /> Add New Job
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gov-cream border-b border-gray-200">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Job Title</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider hidden sm:table-cell">Department</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Closing Date</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => {
                const expired = moment(job.closing_date).isBefore(moment(), "day");
                return (
                  <tr key={job.id} className={`border-b border-gray-50 last:border-0 ${expired ? "opacity-60" : ""}`}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{job.title}</p>
                      <p className="text-xs text-muted-foreground sm:hidden">Dept. of {job.department}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{job.department}</td>
                    <td className="px-4 py-3">
                      <span className={expired ? "text-red-500 font-medium" : "text-muted-foreground"}>{moment(job.closing_date).format("D MMM YYYY")}</span>
                      {expired && <span className="ml-2 text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">Expired</span>}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => onEdit(job)} className="px-3 py-1.5 bg-gov-gold text-gov-green-dark text-xs font-bold rounded hover:bg-gov-gold-dark transition-colors">Edit</button>
                        <button onClick={() => onDelete(job)} className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded hover:bg-red-600 transition-colors">Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {jobs.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">No jobs created yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function EditorTab({ editing, jobForm, setJobForm, saving, onSave, onCancel }: { editing: string | null; jobForm: Record<string, string>; setJobForm: React.Dispatch<React.SetStateAction<Record<string, string>>>; saving: boolean; onSave: () => void; onCancel: () => void }) {
  const update = (field, value) => setJobForm((p) => ({ ...p, [field]: value }));
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="gov-gradient p-5 flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg text-white">{editing === "new" ? "Add New Job" : "Edit Job"}</h2>
        <button onClick={onCancel} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
      </div>
      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1.5">Job Title <span className="text-red-500">*</span></label>
            <input value={jobForm.title} onChange={(e) => update("title", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="e.g. Safety Officer" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Reference Number</label>
            <input value={jobForm.reference_number} onChange={(e) => update("reference_number", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="e.g. HR-2026/01" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1.5">Department</label>
            <select value={jobForm.department} onChange={(e) => update("department", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green">
              {["Labour", "Health", "Education", "Public Works", "Transport"].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Location</label>
            <input value={jobForm.location} onChange={(e) => update("location", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="e.g. Pretoria" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Province</label>
            <select value={jobForm.province} onChange={(e) => update("province", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green">
              {["Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Free State", "Limpopo", "Mpumalanga", "North West", "Northern Cape"].map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1.5">Closing Date <span className="text-red-500">*</span></label>
            <input type="date" value={jobForm.closing_date} onChange={(e) => update("closing_date", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Employment Type</label>
            <select value={jobForm.employment_type} onChange={(e) => update("employment_type", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green">
              {["Permanent", "Contract", "Internship"].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Salary Range</label>
            <input value={jobForm.salary_range} onChange={(e) => update("salary_range", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green" placeholder="e.g. R250,000 - R350,000 p.a." />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5">Job Description <span className="text-red-500">*</span></label>
          <textarea rows={3} value={jobForm.description} onChange={(e) => update("description", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green resize-none" placeholder="Brief description of the role..." />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5">Responsibilities</label>
          <textarea rows={3} value={jobForm.responsibilities} onChange={(e) => update("responsibilities", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green resize-none" placeholder="Key duties and responsibilities..." />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5">Requirements</label>
          <textarea rows={3} value={jobForm.requirements} onChange={(e) => update("requirements", e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green resize-none" placeholder="Qualifications and experience required..." />
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <button onClick={onCancel} className="px-5 py-2.5 text-sm font-medium text-muted-foreground border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={onSave} disabled={saving} className="px-6 py-2.5 bg-gov-green text-white text-sm font-bold rounded-lg hover:bg-gov-green-dark transition-colors disabled:opacity-50">
            {saving ? "Saving..." : editing === "new" ? "Publish Job" : "Update Job"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ApplicationsTab({ applications }: { applications: Application[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gov-cream border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Applicant</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider hidden sm:table-cell">Job</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider hidden md:table-cell">Date</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Tracking</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="border-b border-gray-50 last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{app.full_name}</p>
                  <p className="text-xs text-muted-foreground">{app.email}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{app.job_title}</td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{moment(app.created_date).format("D MMM YYYY")}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{app.tracking_code}</td>
                <td className="px-4 py-3"><span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">{app.status}</span></td>
              </tr>
            ))}
            {applications.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">No applications received yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
