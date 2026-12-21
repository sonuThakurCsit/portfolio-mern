import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

export default function Hero({ profile }) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const whatsappUrl = profile?.whatsappNumber
    ? `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
        profile.whatsappMessage ||
          "Hi, I reviewed your portfolio and would like to connect.",
      )}`
    : "";

  const handleDownloadResume = async (resumeUrl) => {
    if (!resumeUrl) return;

    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const pdfBlob =
        blob.type === "application/pdf"
          ? blob
          : new Blob([blob], { type: "application/pdf" });

      const blobUrl = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "Sonu-Thakur-Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      const downloadUrl = resumeUrl.includes("/upload/")
        ? resumeUrl.replace("/upload/", "/upload/fl_attachment/")
        : resumeUrl;
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    }
  };

  const getViewResumeUrl = (resumeUrl) => {
    if (!resumeUrl) return "";
    return `https://docs.google.com/gview?url=${encodeURIComponent(resumeUrl)}&embedded=true`;
  };

  const handleCopyPhone = async () => {
    if (!profile?.phone) return;
    try {
      await navigator.clipboard.writeText(profile.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const fullName = profile?.fullName || "Your Name";
  const headline = profile?.headline || "MERN Stack Developer";
  const bio =
    profile?.bio ||
    "Building scalable full-stack web applications with React, Node.js, Express, and MongoDB.";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl dark:bg-indigo-500/15" />
        <div className="absolute right-1/5 -bottom-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-600/15" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:items-center md:py-24">
        {/* Left copy & actions */}
        <div className="space-y-6 md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 shadow-2xs dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <Sparkles className="h-3.5 w-3.5" />
            <span>{headline}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              {fullName}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {bio}
            </p>
          </div>

          {/* Primary & secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {profile?.resumeUrl && (
              <>
                <a
                  href={getViewResumeUrl(profile.resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Resume</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleDownloadResume(profile.resumeUrl)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-600 dark:hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
              </>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-85" />
              </a>
            )}
          </div>

          {/* Direct phone pill + copy */}
          {profile?.phone && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-500/60 dark:hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{profile.phone}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right circular portrait frame */}
        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="group relative flex items-center justify-center">
            {/* Ambient glow aura */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500/35 via-violet-500/25 to-emerald-400/25 opacity-80 blur-2xl transition duration-500 group-hover:opacity-100 dark:from-indigo-500/45 dark:via-violet-600/30 dark:to-emerald-500/20" />

            {/* Subtle gradient ring */}
            <div className="relative rounded-full bg-gradient-to-tr from-indigo-600 via-violet-500 to-emerald-400 p-[3px] shadow-2xl transition duration-300 group-hover:scale-[1.02]">
              {profile?.photoUrl ? (
                <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white bg-slate-100 sm:h-72 sm:w-72 dark:border-slate-950 dark:bg-slate-900">
                  <img
                    src={profile.photoUrl}
                    alt={fullName}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/10 dark:ring-white/15" />
                </div>
              ) : (
                <div className="flex h-64 w-64 flex-col items-center justify-center gap-1.5 rounded-full border-4 border-white bg-slate-100 p-6 text-center text-sm text-slate-600 sm:h-72 sm:w-72 dark:border-slate-950 dark:bg-slate-900 dark:text-slate-400">
                  <span className="font-semibold">No photo yet</span>
                  <span className="text-xs text-slate-500 dark:text-slate-500">
                    Upload in Admin
                  </span>
                </div>
              )}
            </div>

            {/* Status badge */}
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to Work
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}