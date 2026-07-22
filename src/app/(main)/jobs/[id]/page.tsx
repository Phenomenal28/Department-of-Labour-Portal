"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { db, type Job } from "@/lib/data";
import { MapPin, Calendar, Building2, Briefcase, ChevronLeft, Clock, Printer, User, GraduationCap, FileText, CheckCircle2, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import moment from "moment";

const STEPS = [
  { label: "Personal Information", icon: User },
  { label: "Employment History", icon: Briefcase },
  { label: "Qualifications", icon: GraduationCap },
  { label: "Declarations & Documents", icon: FileText },
];

interface ApplicationForm {
  full_name: string;
  id_number: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  race: string;
  disability: string;
  current_employer: string;
  current_position: string;
  years_experience: string;
  highest_qualification: string;
  institution: string;
  year_completed: string;
  additional_qualifications: string;
  declaration_accepted: boolean;
}

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");
  const [form, setForm] = useState<ApplicationForm>({
    full_name: "", id_number: "", email: "", phone: "", address: "",
    gender: "", race: "", disability: "No",
    current_employer: "", current_position: "", years_experience: "",
    highest_qualification: "", institution: "", year_completed: "",
    additional_qualifications: "", declaration_accepted: false,
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const loadJob = useCallback(async () => {
    if (!id) return;
    const data = await db.Job.get(id as string);
    setJob(data ?? null);
    setLoading(false);
  }, [id]);

  // Standard one-time data load on mount/id-change; safe despite the React Compiler's stricter effect rule.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { loadJob(); }, [loadJob]);

  const isExpired = job && moment(job.closing_date).isBefore(moment(), "day");

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateStep = () => {
    const errs: Record<string, string> = {};
    if (currentStep === 0) {
      if (!form.full_name.trim()) errs.full_name = "Full name is required";
      if (!form.id_number.trim()) errs.id_number = "ID number is required";
      else if (!/^\d{13}$/.test(form.id_number)) errs.id_number = "Must be 13 digits";
      if (!form.email.trim()) errs.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
      if (!form.phone.trim()) errs.phone = "Phone number is required";
    }
    if (currentStep === 3) {
      if (!form.declaration_accepted) errs.declaration_accepted = "You must accept the declaration";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = () => { if (validateStep()) setCurrentStep((prev) => Math.min(prev + 1, 3)); };
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    const code = "DEL-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    if (!job) return;
    await db.Application.create({
      job_id: String(job.id), job_title: job.title, full_name: form.full_name, id_number: form.id_number,
      email: form.email, phone: form.phone, address: form.address, gender: form.gender || undefined,
      race: form.race || undefined, disability: form.disability, current_employer: form.current_employer,
      current_position: form.current_position, years_experience: form.years_experience ? Number(form.years_experience) : undefined,
      highest_qualification: form.highest_qualification, institution: form.institution,
      year_completed: form.year_completed, additional_qualifications: form.additional_qualifications,
      declaration_accepted: true, tracking_code: code, status: "Received",
    });
    setTrackingCode(code);
    setSubmitting(false);
    setSubmitted(true);
    toast({ title: "Application Submitted", description: "Your Z83 application has been received." });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <AlertTriangle className="w-14 h-14 text-gov-gold mx-auto mb-4" />
        <h2 className="font-heading text-xl font-bold mb-2">Job Not Found</h2>
        <Link href="/jobs" className="text-gov-green font-medium text-sm hover:underline">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div>
      <section className="relative h-40 sm:h-48 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80)" }} />
        <div className="absolute inset-0 bg-gov-green-dark/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <Link href="/jobs" className="inline-flex items-center gap-1 text-white/70 text-sm mb-3 hover:text-white transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Jobs
          </Link>
          <h1 className="font-heading text-xl sm:text-3xl font-bold text-white gov-text-shadow">{job.title}</h1>
          <p className="text-gov-gold text-sm mt-1">Department of {job.department} &mdash; {job.location}</p>
          {isExpired && (
            <div className="mt-2 inline-flex items-center gap-1 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full w-fit">
              <Clock className="w-3 h-3" /> Applications Closed
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="font-heading font-bold text-lg text-gov-green-dark mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-gov-gold" /> Job Details
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                  <div><span className="font-medium">Department:</span> {job.department}</div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                  <div><span className="font-medium">Location:</span> {job.location}{job.province ? `, ${job.province}` : ""}</div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                  <div><span className="font-medium">Closing Date:</span>{" "}<span className={isExpired ? "text-red-500 font-medium" : ""}>{moment(job.closing_date).format("D MMMM YYYY")}</span></div>
                </div>
                {job.salary_range && (
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                    <div><span className="font-medium">Salary:</span> {job.salary_range}</div>
                  </div>
                )}
                {job.reference_number && (
                  <div className="flex items-start gap-2">
                    <FileText className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                    <div><span className="font-medium">Ref No:</span> {job.reference_number}</div>
                  </div>
                )}
                {job.employment_type && (
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-0.5 text-gov-green shrink-0" />
                    <div><span className="font-medium">Type:</span> {job.employment_type}</div>
                  </div>
                )}
              </div>
            </div>
            {job.responsibilities && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-3">Responsibilities</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">{job.responsibilities}</p>
              </div>
            )}
            {job.requirements && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-heading font-bold text-sm text-gov-green-dark mb-3">Requirements</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">{job.requirements}</p>
              </div>
            )}
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-2 text-sm text-gov-green hover:text-gov-green-dark font-medium">
              <Printer className="w-4 h-4" /> Print Job Details
            </button>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="gov-gradient p-5">
                <h2 className="font-heading font-bold text-lg text-white">Complete the Z83 Application Form</h2>
                <p className="text-white/70 text-xs mt-1">All fields marked * are required</p>
              </div>

              {isExpired ? (
                <div className="p-10 text-center">
                  <Clock className="w-14 h-14 text-gray-300 mx-auto mb-4" />
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">Applications are Closed</h3>
                  <p className="text-muted-foreground text-sm">The closing date for this position has passed.</p>
                </div>
              ) : submitted ? (
                <SuccessScreen trackingCode={trackingCode} />
              ) : (
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2">
                    {STEPS.map((step, i) => (
                      <div key={i} className="flex items-center gap-1 shrink-0">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStep ? "bg-gov-green text-white" : "bg-gray-200 text-gray-500"}`}>
                          {i < currentStep ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                        </div>
                        <span className={`text-xs font-medium hidden sm:block ${i <= currentStep ? "text-gov-green-dark" : "text-muted-foreground"}`}>{step.label}</span>
                        {i < STEPS.length - 1 && <div className="w-4 sm:w-8 h-px bg-gray-300 mx-1" />}
                      </div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      {currentStep === 0 && <Step1 form={form} errors={errors} updateField={updateField} />}
                      {currentStep === 1 && <Step2 form={form} errors={errors} updateField={updateField} />}
                      {currentStep === 2 && <Step3 form={form} errors={errors} updateField={updateField} />}
                      {currentStep === 3 && <Step4 form={form} errors={errors} updateField={updateField} />}
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between mt-8 pt-5 border-t border-gray-100">
                    {currentStep > 0 ? (
                      <button onClick={prevStep} className="px-5 py-2.5 text-sm font-medium text-gov-green border border-gov-green rounded hover:bg-gov-green hover:text-white transition-colors">Previous</button>
                    ) : <div />}
                    {currentStep < 3 ? (
                      <button onClick={nextStep} className="px-6 py-2.5 bg-gov-green text-white text-sm font-bold rounded hover:bg-gov-green-dark transition-colors">Next &rarr;</button>
                    ) : (
                      <button onClick={handleSubmit} disabled={submitting}
                        className="px-6 py-2.5 bg-gov-gold text-gov-green-dark text-sm font-bold rounded hover:bg-gov-gold-dark transition-colors disabled:opacity-50">
                        {submitting ? "Submitting..." : "Submit Application"}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SuccessScreen({ trackingCode }: { trackingCode: string }) {
  return (
    <div className="p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="font-heading font-bold text-xl text-foreground mb-2">Application Submitted!</h3>
      <p className="text-muted-foreground text-sm mb-4">Thank you for applying. Your Z83 application has been received.</p>
      <div className="bg-gov-cream rounded-lg p-4 mb-6">
        <p className="text-xs text-muted-foreground mb-1">Your tracking code:</p>
        <p className="text-lg font-bold font-mono tracking-wider text-gov-green-dark">{trackingCode}</p>
        <p className="text-xs text-muted-foreground mt-1">Save this code to track your application status.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/track" className="px-5 py-2.5 bg-gov-green text-white text-sm font-bold rounded hover:bg-gov-green-dark transition-colors">Track Status</Link>
        <Link href="/jobs" className="px-5 py-2.5 border border-gray-200 text-sm font-medium rounded hover:bg-gray-50 transition-colors">Browse More Jobs</Link>
      </div>
    </div>
  );
}

function FormField({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-foreground mb-1.5">{label} {required && <span className="text-red-500">*</span>}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function InputField({ label, required, error, ...props }: { label: string; required?: boolean; error?: string } & React.ComponentPropsWithoutRef<"input">) {
  return (
    <FormField label={label} required={required} error={error}>
      <input {...props} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green focus:border-transparent hover:border-gov-green/50 transition-colors" />
    </FormField>
  );
}

function SelectField({ label, required, error, options, ...props }: { label: string; required?: boolean; error?: string; options: string[] } & React.ComponentPropsWithoutRef<"select">) {
  return (
    <FormField label={label} required={required} error={error}>
      <select {...props} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green focus:border-transparent">
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </FormField>
  );
}

function Step1({ form, errors, updateField }: { form: ApplicationForm; errors: Record<string, string | undefined>; updateField: (field: string, value: string | boolean) => void }) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading font-bold text-sm text-gov-green-dark flex items-center gap-2 mb-2"><User className="w-4 h-4 text-gov-gold" /> Step 1: Personal Information</h3>
      <InputField label="Full Name" required value={form.full_name} error={errors.full_name} onChange={(e) => updateField("full_name", e.target.value)} placeholder="Enter your full name" />
      <InputField label="ID Number (13 digits)" required value={form.id_number} error={errors.id_number} onChange={(e) => updateField("id_number", e.target.value)} placeholder="e.g. 9501015800083" maxLength={13} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField label="Phone Number" required value={form.phone} error={errors.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="e.g. 072 123 4567" />
        <InputField label="Email Address" required value={form.email} error={errors.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@example.co.za" type="email" />
      </div>
      <InputField label="Residential Address" value={form.address} onChange={(e) => updateField("address", e.target.value)} placeholder="Full residential address" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SelectField label="Gender" value={form.gender} options={["Male", "Female", "Other"]} onChange={(e) => updateField("gender", e.target.value)} />
        <SelectField label="Race" value={form.race} options={["African", "Coloured", "Indian", "White", "Other"]} onChange={(e) => updateField("race", e.target.value)} />
        <SelectField label="Disability" value={form.disability} options={["Yes", "No"]} onChange={(e) => updateField("disability", e.target.value)} />
      </div>
    </div>
  );
}

function Step2({ form, updateField }: { form: ApplicationForm; errors: Record<string, string | undefined>; updateField: (field: string, value: string | boolean) => void }) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading font-bold text-sm text-gov-green-dark flex items-center gap-2 mb-2"><Briefcase className="w-4 h-4 text-gov-gold" /> Step 2: Employment History</h3>
      <InputField label="Current Employer" value={form.current_employer} onChange={(e) => updateField("current_employer", e.target.value)} placeholder="Company/Organisation name" />
      <InputField label="Current Position" value={form.current_position} onChange={(e) => updateField("current_position", e.target.value)} placeholder="Your current job title" />
      <InputField label="Years of Experience" value={form.years_experience} type="number" onChange={(e) => updateField("years_experience", e.target.value)} placeholder="e.g. 5" />
    </div>
  );
}

function Step3({ form, updateField }: { form: ApplicationForm; errors: Record<string, string | undefined>; updateField: (field: string, value: string | boolean) => void }) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading font-bold text-sm text-gov-green-dark flex items-center gap-2 mb-2"><GraduationCap className="w-4 h-4 text-gov-gold" /> Step 3: Qualifications</h3>
      <InputField label="Highest Qualification" value={form.highest_qualification} onChange={(e) => updateField("highest_qualification", e.target.value)} placeholder="e.g. B.Com Accounting" />
      <InputField label="Institution" value={form.institution} onChange={(e) => updateField("institution", e.target.value)} placeholder="e.g. University of Pretoria" />
      <InputField label="Year Completed" value={form.year_completed} onChange={(e) => updateField("year_completed", e.target.value)} placeholder="e.g. 2020" />
      <div>
        <label className="block text-xs font-medium text-foreground mb-1.5">Additional Qualifications</label>
        <textarea value={form.additional_qualifications} onChange={(e) => updateField("additional_qualifications", e.target.value)}
          rows={3} placeholder="List any other relevant qualifications, courses or certifications..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-green focus:border-transparent resize-none" />
      </div>
    </div>
  );
}

function Step4({ form, errors, updateField }: { form: ApplicationForm; errors: Record<string, string | undefined>; updateField: (field: string, value: string | boolean) => void }) {
  return (
    <div className="space-y-5">
      <h3 className="font-heading font-bold text-sm text-gov-green-dark flex items-center gap-2 mb-2"><FileText className="w-4 h-4 text-gov-gold" /> Step 4: Declaration &amp; Documents</h3>
      <div className="bg-gov-cream rounded-lg p-4 text-xs leading-relaxed text-muted-foreground">
        <p className="font-medium text-foreground mb-2">Declaration:</p>
        <p>I hereby declare that all information provided in this application is true and correct. I understand that any false statement or omission may result in disqualification from the selection process or dismissal if already appointed. I consent to verification of the information provided, including qualifications, previous employment, and criminal record checks.</p>
      </div>
      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" checked={form.declaration_accepted} onChange={(e) => updateField("declaration_accepted", e.target.checked)}
          className="mt-0.5 w-5 h-5 rounded border-gray-300 text-gov-green focus:ring-gov-green" />
        <span className="text-sm text-foreground">I declare that the information provided is true and correct. <span className="text-red-500">*</span></span>
      </label>
      {errors.declaration_accepted && <p className="text-red-500 text-xs">{errors.declaration_accepted}</p>}
    </div>
  );
}
