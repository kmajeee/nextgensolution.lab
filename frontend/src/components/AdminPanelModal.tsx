import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  ImagePlus,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectClassification,
  type ProjectItem,
} from '../data/projects';

const TOKEN_STORAGE_KEY = 'nslab_admin_token';

const EDITABLE_CATEGORIES = PROJECT_CATEGORIES.filter(
  (c): c is Exclude<ProjectCategory, 'All'> => c !== 'All'
);

const CLASSIFICATIONS: ProjectClassification[] = [
  'Internal Concept',
  'Prototype',
  'Academic Project',
];

interface AdminPanelModalProps {
  open: boolean;
  onClose: () => void;
  onViewProjects: () => void;
  projects: ProjectItem[];
  onProjectsChange: (projects: ProjectItem[]) => void;
  onRefreshProjects: () => Promise<void>;
}

type BannerState = {
  type: 'success' | 'error';
  message: string;
} | null;

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  open,
  onClose,
  onViewProjects,
  projects,
  onProjectsChange,
  onRefreshProjects,
}) => {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [storageMode, setStorageMode] = useState<string>('');
  const [checkingSession, setCheckingSession] = useState(false);

  // Passwordless Email OTP Login state
  const [email, setEmail] = useState('nextgensolution.lab@gmail.com');
  const [otp, setOtp] = useState('');
  const [otpStep, setOtpStep] = useState<'email' | 'verify'>('email');
  const [otpInfo, setOtpInfo] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Add / Edit project form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'All'>>('Web Applications');
  const [classification, setClassification] = useState<ProjectClassification>('Internal Concept');
  const [yearTag, setYearTag] = useState('2026 Build');
  const [description, setDescription] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [stackInput, setStackInput] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [imageValue, setImageValue] = useState('');
  const [imageName, setImageName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Manage list actions
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [banner, setBanner] = useState<BannerState>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formTopRef = useRef<HTMLFormElement>(null);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Verify stored token & refresh authoritative project list when modal opens
  useEffect(() => {
    if (!open || !token) return;
    let active = true;
    setCheckingSession(true);
    fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/session`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken('');
          setAdminEmail('');
          return;
        }
        const data = (await res.json()) as { admin?: { email: string }; storage?: string };
        setAdminEmail(data.admin?.email || '');
        setStorageMode(data.storage || '');

        const projRes = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/projects?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (projRes.ok && active) {
          const projData = (await projRes.json()) as { projects?: ProjectItem[] };
          if (Array.isArray(projData.projects)) {
            onProjectsChange(projData.projects);
          }
        }
      })
      .catch(() => {
        // Ignore transient offline error
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [open, token, onProjectsChange]);

  // Resend cooldown ticker
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  const handleRequestOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError('');
    setOtpInfo('');
    setLoginBusy(true);
    try {
      const res = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        cooldownSeconds?: number;
        waitSeconds?: number;
      } | null;

      if (!res.ok) {
        if (data?.waitSeconds) setCooldown(data.waitSeconds);
        setLoginError(data?.message || 'Could not send OTP code.');
        return;
      }

      setOtpStep('verify');
      setOtp('');
      setCooldown(data?.cooldownSeconds || 30);
      setOtpInfo(
        data?.message || `A 6-digit verification code has been sent to ${email}.`
      );
    } catch {
      setLoginError(
        'Cannot reach the NS Lab backend API. Make sure the backend server is running.'
      );
    } finally {
      setLoginBusy(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginBusy(true);
    try {
      const res = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otp.trim() }),
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        token?: string;
        admin?: { email: string };
        storage?: string;
        message?: string;
      } | null;

      if (!res.ok || !data?.token) {
        setLoginError(data?.message || 'Invalid or expired OTP code.');
        return;
      }

      sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setAdminEmail(data.admin?.email || email);
      setStorageMode(data.storage || '');
      setOtp('');
      setOtpStep('email');
      setOtpInfo('');
      setCooldown(0);
      setBanner(null);

      // Sync latest project list immediately after signing in
      await onRefreshProjects();
    } catch {
      setLoginError(
        'Cannot reach the NS Lab backend API. Make sure the backend server is running.'
      );
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAdminEmail('');
    setOtp('');
    setOtpStep('email');
    setOtpInfo('');
    setCooldown(0);
    setBanner(null);
    setLoginError('');
    resetProjectForm();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setBanner({ type: 'error', message: 'Please choose a PNG, JPG, or WebP image file.' });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setBanner({ type: 'error', message: 'Image must be smaller than 2 MB.' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageValue(String(reader.result || ''));
      setImageName(file.name);
      setBanner(null);
    };
    reader.readAsDataURL(file);
  };

  const resetProjectForm = () => {
    setEditingId(null);
    setTitle('');
    setSubtitle('');
    setCategory('Web Applications');
    setClassification('Internal Concept');
    setYearTag('2026 Build');
    setDescription('');
    setHighlightsInput('');
    setStackInput('');
    setProjectUrl('');
    setImageValue('');
    setImageName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startEditProject = (project: ProjectItem) => {
    setEditingId(project.id);
    setTitle(project.title);
    setSubtitle(project.subtitle);
    setCategory(project.category);
    setClassification(project.classification);
    setYearTag(project.yearTag || '2026 Build');
    setDescription(project.description);
    setHighlightsInput((project.highlights || []).join('\n'));
    setStackInput((project.stack || []).join(', '));
    setProjectUrl(project.projectUrl || '');
    setImageValue(project.image || '');
    setImageName(project.image?.startsWith('data:') ? 'Uploaded image' : '');
    setConfirmDeleteId(null);
    setBanner(null);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setBanner(null);

    const stack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const highlights = highlightsInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (stack.length === 0) {
      setBanner({ type: 'error', message: 'Add at least one technology (comma-separated).' });
      return;
    }

    const isEditing = Boolean(editingId);
    const endpoint = isEditing
      ? `${SITE_CONFIG.apiBaseUrl}/api/admin/projects/${encodeURIComponent(editingId as string)}`
      : `${SITE_CONFIG.apiBaseUrl}/api/admin/projects`;

    setSubmitting(true);
    try {
      const res = await fetch(endpoint, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          subtitle,
          category,
          classification,
          yearTag,
          description,
          highlights,
          stack,
          projectUrl,
          image: imageValue,
          surface: 'dark',
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        storage?: string;
        project?: ProjectItem;
      } | null;

      if (res.status === 401) {
        handleLogout();
        setLoginError('Session expired. Please sign in again.');
        return;
      }

      if (!res.ok || !data?.project) {
        setBanner({
          type: 'error',
          message: data?.message || (isEditing ? 'Failed to update project.' : 'Failed to add project.'),
        });
        return;
      }

      setStorageMode(data.storage || storageMode);
      const savedProject = data.project;

      if (isEditing) {
        onProjectsChange(projects.map((p) => (p.id === savedProject.id ? savedProject : p)));
      } else {
        onProjectsChange([savedProject, ...projects]);
      }

      // Immediately re-sync authoritative state from MongoDB
      await onRefreshProjects();

      resetProjectForm();
      setBanner({
        type: 'success',
        message:
          data.message ||
          (isEditing
            ? `"${savedProject.title}" updated on the website.`
            : `"${savedProject.title}" added and live on the website.`),
      });
    } catch {
      setBanner({ type: 'error', message: 'Could not connect to the backend server.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string, projectTitle: string) => {
    setDeletingId(id);
    setBanner(null);
    try {
      const res = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/projects/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json().catch(() => null)) as { message?: string } | null;

      if (res.status === 401) {
        handleLogout();
        setLoginError('Session expired. Please sign in again.');
        return;
      }

      if (!res.ok) {
        setBanner({ type: 'error', message: data?.message || 'Could not remove project.' });
        return;
      }

      if (editingId === id) {
        resetProjectForm();
      }
      setConfirmDeleteId(null);
      onProjectsChange(projects.filter((p) => p.id !== id));
      await onRefreshProjects();
      setBanner({ type: 'success', message: `"${projectTitle}" removed from the website.` });
    } catch {
      setBanner({ type: 'error', message: 'Could not reach the backend server.' });
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetDefaults = async () => {
    setResetting(true);
    setBanner(null);
    try {
      const res = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/projects/reset`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json().catch(() => null)) as {
        projects?: ProjectItem[];
        message?: string;
        storage?: string;
      } | null;

      if (res.status === 401) {
        handleLogout();
        setLoginError('Session expired. Please sign in again.');
        return;
      }

      if (!res.ok || !Array.isArray(data?.projects)) {
        setBanner({ type: 'error', message: data?.message || 'Could not restore defaults.' });
        return;
      }

      setConfirmReset(false);
      resetProjectForm();
      setStorageMode(data.storage || storageMode);
      onProjectsChange(data.projects);
      setBanner({
        type: 'success',
        message: data.message || 'Default showcase projects restored.',
      });
    } catch {
      setBanner({ type: 'error', message: 'Could not reach the backend server.' });
    } finally {
      setResetting(false);
    }
  };

  const isAuthenticated = Boolean(token) && !checkingSession;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="admin-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-stone-brand/20 bg-obsidian text-stone-brand shadow-darkGlow"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-brand/15 bg-obsidian/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/nslab-mark-light.png"
                  alt="NS' Lab"
                  className="h-8 w-auto object-contain"
                />
                <div>
                  <h3
                    id="admin-modal-title"
                    className="font-display text-lg font-bold uppercase tracking-tight text-stone-soft"
                  >
                    NS Lab Admin Panel
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-muted">
                    {isAuthenticated ? 'Add, Edit & Remove Projects' : 'Restricted Access'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/25 px-3.5 py-2 text-xs font-medium text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close admin panel"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-brand/25 text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              {checkingSession ? (
                <div className="flex flex-col items-center justify-center py-16 text-stone-muted">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <p className="mt-3 text-xs uppercase tracking-[0.2em]">Verifying session...</p>
                </div>
              ) : !isAuthenticated ? (
                /* PASSWORDLESS EMAIL OTP LOGIN VIEW */
                <div className="mx-auto max-w-md space-y-6 py-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-stone-brand/20 bg-obsidian-elevated">
                      {otpStep === 'email' ? (
                        <Lock className="h-5 w-5 text-stone-brand" />
                      ) : (
                        <KeyRound className="h-5 w-5 text-stone-brand" />
                      )}
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-stone-soft">
                      {otpStep === 'email' ? 'Admin Email Sign In' : 'Enter Verification Code'}
                    </h4>
                    <p className="mt-1.5 text-sm text-stone-brand/70">
                      {otpStep === 'email'
                        ? 'We will email a 6-digit one-time OTP to verify your admin access.'
                        : 'Check your Gmail inbox (and spam folder) for the 6-digit OTP code.'}
                    </p>
                  </div>

                  {otpStep === 'email' ? (
                    <form onSubmit={handleRequestOtp} className="space-y-5" autoComplete="off">
                      <div>
                        <label
                          htmlFor="admin-email"
                          className="block font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand"
                        >
                          Authorized Admin Email
                        </label>
                        <div className="relative mt-2">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-muted" />
                          <input
                            id="admin-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nextgensolution.lab@gmail.com"
                            className="w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep py-3 pl-10 pr-4 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                          />
                        </div>
                      </div>

                      {loginError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-stone-brand/40 bg-obsidian-elevated p-3.5 text-xs text-stone-soft"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-stone-brand" />
                          <span>{loginError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loginBusy}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-brand py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-stone-soft disabled:opacity-60"
                      >
                        {loginBusy ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending OTP...</span>
                          </>
                        ) : (
                          <>
                            <Mail className="h-4 w-4" />
                            <span>Send OTP Code</span>
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-5" autoComplete="off">
                      {otpInfo && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-stone-brand/25 bg-obsidian-deep p-3.5 text-xs text-stone-brand">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-stone-soft" />
                          <span>{otpInfo}</span>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="admin-otp"
                          className="block font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand"
                        >
                          6-Digit OTP Code
                        </label>
                        <input
                          id="admin-otp"
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          pattern="\d{6}"
                          required
                          autoFocus
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          placeholder="000000"
                          className="mt-2 w-full rounded-xl border border-stone-brand/25 bg-obsidian-deep px-4 py-4 text-center font-display text-3xl font-bold tracking-[0.45em] text-stone-soft placeholder:text-stone-muted/40 focus:border-stone-brand focus:outline-none"
                        />
                        <p className="mt-2 text-center text-[11px] text-stone-muted">
                          Expires in 5 minutes · Single-use code
                        </p>
                      </div>

                      {loginError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-stone-brand/40 bg-obsidian-elevated p-3.5 text-xs text-stone-soft"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-stone-brand" />
                          <span>{loginError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loginBusy || otp.length !== 6}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-brand py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-stone-soft disabled:opacity-60"
                      >
                        {loginBusy ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Verifying...</span>
                          </>
                        ) : (
                          <span>Verify &amp; Enter Admin Panel</span>
                        )}
                      </button>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setOtpStep('email');
                            setOtp('');
                            setOtpInfo('');
                            setLoginError('');
                          }}
                          className="text-stone-muted underline hover:text-stone-brand"
                        >
                          Change Email
                        </button>
                        <button
                          type="button"
                          disabled={loginBusy || cooldown > 0}
                          onClick={() => handleRequestOtp()}
                          className="font-medium text-stone-brand transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:text-stone-muted"
                        >
                          {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              ) : (
                /* DASHBOARD VIEW */
                <div className="space-y-8">
                  {/* Status Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-brand/15 bg-obsidian-deep px-5 py-3.5 text-xs">
                    <div className="flex items-center gap-2 text-stone-brand/85">
                      <span className="h-2 w-2 rounded-full bg-stone-brand" />
                      <span>Signed in as</span>
                      <strong className="text-stone-soft">{adminEmail}</strong>
                    </div>
                    <div className="flex items-center gap-2 text-stone-muted">
                      <Database className="h-3.5 w-3.5" />
                      <span>
                        Storage:{' '}
                        <strong className="text-stone-brand">
                          {storageMode === 'mongodb' ? 'MongoDB Atlas' : 'Local Persistent Store'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Feedback Banner */}
                  {banner && (
                    <div
                      role="status"
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
                        banner.type === 'success'
                          ? 'border-stone-brand/40 bg-stone-brand text-obsidian'
                          : 'border-stone-brand/40 bg-obsidian-elevated text-stone-soft'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {banner.type === 'success' ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        )}
                        <span className="font-medium">{banner.message}</span>
                      </div>
                      {banner.type === 'success' && (
                        <button
                          type="button"
                          onClick={onViewProjects}
                          className="shrink-0 rounded-full bg-obsidian px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand transition-colors hover:bg-obsidian-elevated"
                        >
                          View on Website →
                        </button>
                      )}
                    </div>
                  )}

                  {/* Add / Edit Project Form */}
                  <form
                    ref={formTopRef}
                    onSubmit={handleSubmitProject}
                    className={`space-y-5 rounded-2xl border p-5 transition-colors sm:p-7 ${
                      editingId
                        ? 'border-stone-brand/55 bg-obsidian-elevated/70'
                        : 'border-stone-brand/15 bg-obsidian-elevated/45'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-brand/15 pb-4">
                      <div className="flex items-center gap-2">
                        {editingId ? (
                          <Pencil className="h-4 w-4 text-stone-brand" />
                        ) : (
                          <Plus className="h-4 w-4 text-stone-brand" />
                        )}
                        <h4 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-stone-soft">
                          {editingId ? `Editing: ${title || 'Project'}` : 'Add Future Project'}
                        </h4>
                      </div>

                      {editingId && (
                        <button
                          type="button"
                          onClick={resetProjectForm}
                          className="rounded-full border border-stone-brand/25 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Project Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. NovaPay"
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Subtitle *
                        </label>
                        <input
                          type="text"
                          required
                          value={subtitle}
                          onChange={(e) => setSubtitle(e.target.value)}
                          placeholder="e.g. Smart Billing Web Platform"
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Category *
                        </label>
                        <select
                          value={category}
                          onChange={(e) =>
                            setCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                          }
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft focus:border-stone-brand focus:outline-none"
                        >
                          {EDITABLE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Project Type *
                        </label>
                        <select
                          value={classification}
                          onChange={(e) =>
                            setClassification(e.target.value as ProjectClassification)
                          }
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft focus:border-stone-brand focus:outline-none"
                        >
                          {CLASSIFICATIONS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Tag / Year
                        </label>
                        <input
                          type="text"
                          value={yearTag}
                          onChange={(e) => setYearTag(e.target.value)}
                          placeholder="2026 Build"
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                        Description *
                      </label>
                      <textarea
                        rows={3}
                        required
                        minLength={15}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe what the project solves, how it works, and its impact..."
                        className="mt-1.5 w-full resize-y rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Tech Stack * (comma-separated)
                        </label>
                        <input
                          type="text"
                          required
                          value={stackInput}
                          onChange={(e) => setStackInput(e.target.value)}
                          placeholder="React, TypeScript, Node.js, MongoDB"
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Live Link (optional)
                        </label>
                        <input
                          type="url"
                          value={projectUrl}
                          onChange={(e) => setProjectUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="mt-1.5 w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                        Key Highlights (optional, one per line)
                      </label>
                      <textarea
                        rows={2}
                        value={highlightsInput}
                        onChange={(e) => setHighlightsInput(e.target.value)}
                        placeholder={'Real-time analytics dashboard\nMobile responsive interface'}
                        className="mt-1.5 w-full resize-y rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                      />
                    </div>

                    {/* Preview Image Upload or URL */}
                    <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12">
                      <div className="space-y-2 sm:col-span-8">
                        <label className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-brand">
                          Preview Image (URL, path, or upload PNG/JPG/WebP, max 2 MB)
                        </label>
                        <input
                          type="text"
                          value={imageValue.startsWith('data:') ? '' : imageValue}
                          onChange={(e) => {
                            setImageValue(e.target.value);
                            setImageName('');
                          }}
                          placeholder="https://... or /assets/... (leave blank for default cover)"
                          className="w-full rounded-xl border border-stone-brand/20 bg-obsidian-deep px-3.5 py-2.5 text-sm text-stone-soft placeholder:text-stone-muted/70 focus:border-stone-brand focus:outline-none"
                        />
                        <div className="flex flex-wrap items-center gap-3">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/30 px-3.5 py-1.5 text-xs font-medium text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
                          >
                            <ImagePlus className="h-3.5 w-3.5" />
                            <span>{imageName || 'Upload Screenshot'}</span>
                          </button>
                          {imageValue && (
                            <button
                              type="button"
                              onClick={() => {
                                setImageValue('');
                                setImageName('');
                                if (fileInputRef.current) fileInputRef.current.value = '';
                              }}
                              className="text-xs text-stone-muted underline hover:text-stone-brand"
                            >
                              Clear image
                            </button>
                          )}
                        </div>
                      </div>

                      {imageValue && (
                        <div className="overflow-hidden rounded-xl border border-stone-brand/20 bg-obsidian-deep sm:col-span-4">
                          <img
                            src={imageValue}
                            alt="Preview"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                      {banner && (
                        <div className="mr-auto flex items-center gap-2 text-xs font-medium text-stone-soft">
                          {banner.type === 'success' ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-stone-brand" />
                              <span>{banner.message}</span>
                              <button
                                type="button"
                                onClick={onViewProjects}
                                className="ml-1 underline hover:text-stone-brand"
                              >
                                View
                              </button>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-3.5 w-3.5 text-stone-brand" />
                              <span>{banner.message}</span>
                            </>
                          )}
                        </div>
                      )}
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetProjectForm}
                          className="rounded-full border border-stone-brand/25 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand transition-colors hover:bg-stone-brand/10"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full bg-stone-brand px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-stone-soft disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>{editingId ? 'Saving...' : 'Publishing...'}</span>
                          </>
                        ) : editingId ? (
                          <>
                            <Save className="h-4 w-4" />
                            <span>Save Changes</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            <span>Publish Project to Website</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {/* Unified Manage All Already-Added Projects List */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-brand/15 pb-3">
                      <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-stone-soft">
                        All Projects on Website ({projects.length})
                      </h4>

                      {!confirmReset ? (
                        <button
                          type="button"
                          onClick={() => setConfirmReset(true)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/20 px-3 py-1 text-[11px] font-medium text-stone-muted transition-colors hover:border-stone-brand/50 hover:text-stone-brand"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Restore Defaults</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="text-stone-brand">Reset to 8 defaults?</span>
                          <button
                            type="button"
                            disabled={resetting}
                            onClick={handleResetDefaults}
                            className="rounded-full bg-stone-brand px-3 py-1 font-semibold text-obsidian hover:bg-stone-soft disabled:opacity-50"
                          >
                            {resetting ? 'Restoring...' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="rounded-full border border-stone-brand/25 px-3 py-1 text-stone-brand"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    {projects.length === 0 ? (
                      <p className="mt-4 rounded-xl border border-dashed border-stone-brand/15 p-6 text-center text-xs text-stone-muted">
                        All projects have been removed. Add a new project above or click{' '}
                        <strong>Restore Defaults</strong>.
                      </p>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 gap-3">
                        {projects.map((project) => {
                          const isBeingEdited = editingId === project.id;
                          const isConfirmingDelete = confirmDeleteId === project.id;
                          const isDeleting = deletingId === project.id;

                          return (
                            <div
                              key={project.id}
                              className={`flex flex-col justify-between gap-3 rounded-2xl border p-3.5 transition-colors sm:flex-row sm:items-center ${
                                isBeingEdited
                                  ? 'border-stone-brand/60 bg-obsidian-elevated'
                                  : 'border-stone-brand/15 bg-obsidian-deep hover:border-stone-brand/35'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3.5">
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  className="h-14 w-20 shrink-0 rounded-xl object-cover bg-obsidian"
                                />
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className="truncate font-display text-sm font-bold text-stone-soft">
                                      {project.title}
                                    </p>
                                    <span className="rounded-full border border-stone-brand/20 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-stone-muted">
                                      {project.classification}
                                    </span>
                                    {isBeingEdited && (
                                      <span className="rounded-full bg-stone-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-obsidian">
                                        Editing
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-0.5 truncate text-xs text-stone-brand/70">
                                    {project.subtitle}
                                  </p>
                                  <p className="mt-0.5 truncate text-[11px] text-stone-muted">
                                    {project.category} · {(project.stack || []).slice(0, 4).join(', ')}
                                  </p>
                                </div>
                              </div>

                              {/* Edit & Remove Controls */}
                              <div className="flex shrink-0 items-center justify-end gap-2">
                                {isConfirmingDelete ? (
                                  <>
                                    <span className="text-[11px] text-stone-brand">Remove?</span>
                                    <button
                                      type="button"
                                      disabled={isDeleting}
                                      onClick={() => handleDeleteProject(project.id, project.title)}
                                      className="inline-flex items-center gap-1 rounded-full bg-stone-brand px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-stone-soft disabled:opacity-50"
                                    >
                                      {isDeleting ? (
                                        <Loader2 className="h-3 w-3 animate-spin" />
                                      ) : (
                                        'Confirm'
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="rounded-full border border-stone-brand/25 px-3 py-1.5 text-[11px] font-medium text-stone-brand hover:bg-stone-brand/10"
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => startEditProject(project)}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
                                    >
                                      <Pencil className="h-3 w-3" />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(project.id)}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-muted transition-colors hover:border-stone-brand hover:bg-stone-brand hover:text-obsidian"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                      <span>Remove</span>
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
