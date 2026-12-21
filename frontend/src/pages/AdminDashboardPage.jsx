import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sun,
  Moon,
  LogOut,
  ExternalLink,
  User,
  Wrench,
  FolderGit2,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Share2,
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const SOCIAL_FIELDS = [
  ['youtube', 'YouTube URL'],
  ['facebook', 'Facebook URL'],
  ['instagram', 'Instagram URL'],
  ['twitter', 'Twitter / X URL'],
  ['telegram', 'Telegram URL'],
  ['github', 'GitHub URL'],
  ['linkedin', 'LinkedIn URL'],
];

const INITIAL_PROFILE = {
  fullName: '',
  headline: '',
  bio: '',
  phone: '',
  whatsappNumber: '',
  whatsappMessage: '',
  socialLinks: {
    youtube: '',
    facebook: '',
    instagram: '',
    twitter: '',
    telegram: '',
    github: '',
    linkedin: '',
  },
};

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500';

const CARD_CLASS =
  'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none';

function toArray(payload, key) {
  if (Array.isArray(payload)) return payload;
  if (key && Array.isArray(payload?.[key])) return payload[key];
  return [];
}

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const [skillForm, setSkillForm] = useState({ name: '', category: 'Frontend', level: 85 });
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    techStack: '',
    liveUrl: '',
    githubUrl: '',
  });
  const [projectImage, setProjectImage] = useState(null);

  const loadAll = async () => {
    setError('');
    try {
      const [pRes, sRes, prRes] = await Promise.all([
        api.get('/profile'),
        api.get('/skills'),
        api.get('/projects'),
      ]);

      const profileData = pRes?.data?.profile || pRes?.data || {};
      setProfile({
        ...INITIAL_PROFILE,
        ...profileData,
        socialLinks: {
          ...INITIAL_PROFILE.socialLinks,
          ...(profileData?.socialLinks || {}),
        },
      });

      setSkills(toArray(sRes?.data, 'skills'));
      setProjects(toArray(prRes?.data, 'projects'));
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load dashboard data.');
      setSkills([]);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    try {
      await api.put('/profile', profile);
      setStatus('Profile and social links updated.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleMediaUpload = async (endpoint, fieldName, file) => {
    if (!file) return;
    setStatus('');
    setError('');
    try {
      const formData = new FormData();
      formData.append(fieldName, file);
      await api.post(endpoint, formData);
      await loadAll();
      setStatus(`${fieldName} uploaded to Cloudinary.`);
    } catch (err) {
      setError(err?.response?.data?.message || `Failed to upload ${fieldName}.`);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    try {
      await api.post('/skills', { ...skillForm, level: Number(skillForm.level) || 0 });
      setSkillForm({ name: '', category: 'Frontend', level: 85 });
      await loadAll();
      setStatus('Skill added.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add skill.');
    }
  };

  const handleDeleteSkill = async (id) => {
    setError('');
    try {
      await api.delete(`/skills/${id}`);
      setSkills((prev) => (Array.isArray(prev) ? prev.filter((s) => s._id !== id) : []));
      setStatus('Skill deleted.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete skill.');
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    try {
      const formData = new FormData();
      formData.append('title', projectForm.title);
      formData.append('description', projectForm.description);
      formData.append('techStack', projectForm.techStack);
      formData.append('liveUrl', projectForm.liveUrl);
      formData.append('githubUrl', projectForm.githubUrl);
      if (projectImage) formData.append('image', projectImage);

      await api.post('/projects', formData);
      setProjectForm({ title: '', description: '', techStack: '', liveUrl: '', githubUrl: '' });
      setProjectImage(null);
      await loadAll();
      setStatus('Project created.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create project.');
    }
  };

  const handleDeleteProject = async (id) => {
    setError('');
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => (Array.isArray(prev) ? prev.filter((p) => p._id !== id) : []));
      setStatus('Project deleted.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete project.');
    }
  };

  const safeSkills = Array.isArray(skills) ? skills : [];
  const safeProjects = Array.isArray(projects) ? projects : [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {user?.email || 'Admin'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Portfolio
            </Link>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className={CARD_CLASS}>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Published Skills
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
              {safeSkills.length}
            </p>
          </div>
          <div className={CARD_CLASS}>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Published Projects
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
              {safeProjects.length}
            </p>
          </div>
          <div className={CARD_CLASS}>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Theme Mode
            </p>
            <p className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {isDark ? 'Dark' : 'Light'}
            </p>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {status && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status}</span>
          </div>
        )}

        {loading ? (
          <div className={`${CARD_CLASS} text-sm text-slate-600 dark:text-slate-400`}>
            Loading dashboard...
          </div>
        ) : (
          <>
            <section className={CARD_CLASS}>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Profile &amp; Contact
                </h2>
              </div>

              <form onSubmit={handleProfileSave} className="mt-5 grid gap-4 md:grid-cols-2">
                <input
                  placeholder="Full Name"
                  value={profile.fullName || ''}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="Headline"
                  value={profile.headline || ''}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="Phone"
                  value={profile.phone || ''}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="WhatsApp Number (e.g. 917061530120)"
                  value={profile.whatsappNumber || ''}
                  onChange={(e) => setProfile({ ...profile, whatsappNumber: e.target.value })}
                  className={INPUT_CLASS}
                />
                <textarea
                  rows={3}
                  placeholder="Bio"
                  value={profile.bio || ''}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className={`${INPUT_CLASS} md:col-span-2`}
                />

                <div className="space-y-3 border-t border-slate-200 pt-5 md:col-span-2 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <Share2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Social Media Links (Footer)
                    </h3>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {SOCIAL_FIELDS.map(([key, label]) => (
                      <input
                        key={key}
                        placeholder={label}
                        value={profile.socialLinks?.[key] || ''}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            socialLinks: {
                              ...(profile.socialLinks || {}),
                              [key]: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Save Profile
                  </button>
                </div>
              </form>

              <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 md:grid-cols-2 dark:border-slate-800">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <Upload className="h-3.5 w-3.5" />
                    Profile Photo (Cloudinary)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleMediaUpload('/profile/photo', 'photo', e.target.files?.[0])}
                    className="mt-2 block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-indigo-500 dark:text-slate-300"
                  />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <Upload className="h-3.5 w-3.5" />
                    Resume PDF (Cloudinary)
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => handleMediaUpload('/profile/resume', 'resume', e.target.files?.[0])}
                    className="mt-2 block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-indigo-500 dark:text-slate-300"
                  />
                </div>
              </div>
            </section>

            <section className={CARD_CLASS}>
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Skills ({safeSkills.length})
                </h2>
              </div>

              <form onSubmit={handleAddSkill} className="mt-5 flex flex-wrap gap-3">
                <input
                  placeholder="Skill name"
                  required
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  className={`${INPUT_CLASS} sm:w-56`}
                />
                <input
                  placeholder="Category"
                  value={skillForm.category}
                  onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                  className={`${INPUT_CLASS} sm:w-44`}
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={skillForm.level}
                  onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                  className={`${INPUT_CLASS} w-24`}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <Plus className="h-4 w-4" />
                  Add Skill
                </button>
              </form>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {safeSkills.map((s) => (
                  <span
                    key={s._id}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <span>
                      {s.name} ({s.level}%)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSkill(s._id)}
                      aria-label={`Delete ${s.name}`}
                      className="text-rose-600 transition hover:text-rose-500 dark:text-rose-400 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </section>

            <section className={CARD_CLASS}>
              <div className="flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Projects ({safeProjects.length})
                </h2>
              </div>

              <form onSubmit={handleAddProject} className="mt-5 grid gap-3.5 md:grid-cols-2">
                <input
                  placeholder="Title"
                  required
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="Tech stack (comma separated)"
                  value={projectForm.techStack}
                  onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="Live URL"
                  value={projectForm.liveUrl}
                  onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                  className={INPUT_CLASS}
                />
                <input
                  placeholder="GitHub URL"
                  value={projectForm.githubUrl}
                  onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                  className={INPUT_CLASS}
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  required
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className={`${INPUT_CLASS} md:col-span-2`}
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProjectImage(e.target.files?.[0] || null)}
                  className="text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-200 file:px-3 py-1.5 file:text-xs file:font-semibold file:text-slate-900 hover:file:bg-slate-300 dark:text-slate-300 dark:file:bg-slate-800 dark:file:text-slate-100 dark:hover:file:bg-slate-700"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
              </form>

              <div className="mt-5 space-y-2.5">
                {safeProjects.map((p) => (
                  <div
                    key={p._id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800/70"
                  >
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {p.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p._id)}
                      className="inline-flex items-center gap-1 font-medium text-rose-600 transition hover:text-rose-500 dark:text-rose-400 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}