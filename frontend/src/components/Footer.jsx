import {
  Video,
  Globe,
  Camera,
  Share2,
  Send,
  Code2,
  Briefcase,
  Phone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SOCIAL_CONFIG = [
  { key: 'youtube', label: 'YouTube', Icon: Video },
  { key: 'facebook', label: 'Facebook', Icon: Globe },
  { key: 'instagram', label: 'Instagram', Icon: Camera },
  { key: 'twitter', label: 'Twitter / X', Icon: Share2 },
  { key: 'telegram', label: 'Telegram', Icon: Send },
  { key: 'github', label: 'GitHub', Icon: Code2 },
  { key: 'linkedin', label: 'LinkedIn', Icon: Briefcase },
];

function normalizeUrl(url = '') {
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function Footer({ profile }) {
  const { isAuthenticated } = useAuth();
  const name = profile?.fullName || 'Sonu Thakur';
  const headline = profile?.headline || 'MERN Stack Developer';
  const social = profile?.socialLinks || {};

  const activeSocials = SOCIAL_CONFIG.map((item) => ({
    ...item,
    href: normalizeUrl(social[item.key]),
  })).filter((item) => Boolean(item.href));

  const whatsappDigits = String(profile?.whatsappNumber || '').replace(/\D/g, '');
  const whatsappHref = whatsappDigits ? `https://wa.me/${whatsappDigits}` : '';

  return (
    <footer className="border-t border-slate-300 bg-white text-slate-800 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              {name}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-400">
              {headline}
            </p>
            {profile?.phone && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-400">
                <Phone className="h-3.5 w-3.5" />
                {profile.phone}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-400">
              Quick Links
            </h4>
            <div className="flex flex-col gap-1.5 text-sm font-medium text-slate-800 dark:text-slate-300">
              <a
                href="#skills"
                className="hover:text-slate-950 dark:hover:text-white"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="hover:text-slate-950 dark:hover:text-white"
              >
                Projects
              </a>
              {isAuthenticated && (
                <a
                  href="/admin"
                  className="hover:text-slate-950 dark:hover:text-white"
                >
                  Admin Dashboard
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  WhatsApp Contact
                </a>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-400">
              Follow Me
            </h4>
            {activeSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {activeSocials.map(({ key, label, Icon, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-900 hover:border-indigo-500/60 hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-700 dark:text-slate-500">
                Add social links from Admin Dashboard.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-300 pt-6 text-xs font-medium text-slate-700 sm:flex-row dark:border-slate-900 dark:text-slate-500">
          <span>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </span>
          <span>Built with React, Tailwind &amp; MongoDB</span>
        </div>
      </div>
    </footer>
  );
}