import Link from "next/link";
import { MapPin, Calendar, Building2, Clock, Bookmark, BookmarkCheck } from "lucide-react";
import { motion } from "framer-motion";
import moment from "moment";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  closing_date: string;
  salary_range?: string;
}

interface JobCardProps {
  job: Job;
  saved?: boolean;
  onToggleSave?: (job: Job) => void;
}

export default function JobCard({ job, saved = false, onToggleSave }: JobCardProps) {
  const isExpired = moment(job.closing_date).isBefore(moment(), "day");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative rounded-lg border-l-4 bg-white shadow-sm gov-card-hover overflow-hidden ${
        isExpired
          ? "border-l-gray-400 opacity-60"
          : "border-l-gov-green"
      }`}
    >
      {/* Expired overlay */}
      {isExpired && (
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-500 text-white text-xs font-bold rounded-full">
            <Clock className="w-3 h-3" />
            Expired
          </span>
        </div>
      )}

      <div className="p-5">
        {/* Title */}
        <h3 className={`font-heading font-bold text-lg mb-2 pr-20 ${isExpired ? "text-gray-500" : "text-gov-green-dark"}`}>
          {job.title}
        </h3>

        {/* Department */}
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-4 h-4 text-gov-green" />
          <span className="text-sm text-muted-foreground">
            Department of {job.department}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="w-4 h-4 text-gov-gold-dark" />
          <span className="text-sm text-muted-foreground">{job.location}</span>
        </div>

        {/* Closing date */}
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-gov-gold-dark" />
          <span className={`text-sm font-medium ${isExpired ? "text-red-500" : "text-muted-foreground"}`}>
            Closing Date: {moment(job.closing_date).format("D MMMM YYYY")}
          </span>
        </div>

        {/* Salary */}
        {job.salary_range && (
          <p className="text-xs text-muted-foreground mb-4">
            Salary: {job.salary_range}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2">
          {isExpired ? (
            <span className="px-4 py-2 bg-gray-200 text-gray-500 text-sm font-medium rounded cursor-not-allowed">
              Applications Closed
            </span>
          ) : (
            <Link
              href={`/jobs/${job.id}`}
              className="inline-flex px-5 py-2 bg-gov-gold text-gov-green-dark text-sm font-bold rounded hover:bg-gov-gold-dark transition-colors"
            >
              Apply Now
            </Link>
          )}

          {onToggleSave && (
            <button
              onClick={() => onToggleSave(job)}
              className="ml-auto p-2 rounded hover:bg-gov-light transition-colors"
              aria-label={saved ? "Unsave job" : "Save job"}
            >
              {saved ? (
                <BookmarkCheck className="w-5 h-5 text-gov-green" />
              ) : (
                <Bookmark className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}