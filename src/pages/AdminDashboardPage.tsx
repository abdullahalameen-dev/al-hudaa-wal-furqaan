import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Settings,
  Trash2,
  Users,
} from 'lucide-react';
import type {
  AdminDashboardPayload,
  BookingEnquiry,
  BookingStatus,
  PackageStatus,
  SiteSettings,
  TravelPackage,
} from '../../shared/types.ts';
import { AdminContentManager } from '../components/AdminContentManager.tsx';
import { useApp } from '../context/AppContext.tsx';
import { formatNaira } from '../lib/i18n.ts';

type AdminTab = 'overview' | 'bookings' | 'packages' | 'content' | 'settings';

export function AdminDashboardPage() {
  const { navigate, refreshSite } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [data, setData] = useState<AdminDashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);

  // Bookings filters & edit state
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingTypeFilter, setBookingTypeFilter] = useState('all');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('all');
  const [editingBooking, setEditingBooking] = useState<BookingEnquiry | null>(null);
  const [confirmDeleteBookingId, setConfirmDeleteBookingId] = useState<string | null>(null);

  // Package edit state
  const [editingPkg, setEditingPkg] = useState<TravelPackage | null>(null);
  const [pkgInclusionsEnText, setPkgInclusionsEnText] = useState('');
  const [pkgInclusionsArText, setPkgInclusionsArText] = useState('');
  const [confirmDeletePkgId, setConfirmDeletePkgId] = useState<string | null>(null);

  // Settings edit state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings | null>(null);
  const [additionalPhonesText, setAdditionalPhonesText] = useState('');
  const [saving, setSaving] = useState(false);

  const showNotice = (ok: boolean, text: string) => {
    setToast({ ok, text });
    window.setTimeout(() => setToast(null), 5000);
  };

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/dashboard', { credentials: 'include' });
      if (res.status === 401) {
        navigate('/admin/login');
        return;
      }
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setError(body.error || 'Failed to load dashboard data.');
        return;
      }
      const payload = (await res.json()) as AdminDashboardPayload;
      setData(payload);
      setSettingsDraft(payload.settings);
      setAdditionalPhonesText(payload.settings.additionalPhones.join(', '));
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    navigate('/admin/login');
  };

  const handleInitSheets = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/sheets/init', {
        method: 'POST',
        credentials: 'include',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
      const result = (await res.json()) as {
        ok: boolean;
        seededTabs?: string[];
        alreadyPopulatedTabs?: string[];
        error?: string;
      };
      if (result.ok) {
        showNotice(
          true,
          `Google Sheets ready. Seeded: ${result.seededTabs?.join(', ') || 'none'}. Existing: ${
            result.alreadyPopulatedTabs?.join(', ') || 'none'
          }.`
        );
        await loadDashboard();
        await refreshSite();
      } else {
        showNotice(false, result.error || 'Initialization failed.');
      }
    } finally {
      setSaving(false);
    }
  };

  const saveBookingUpdate = async () => {
    if (!editingBooking) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/bookings/${encodeURIComponent(editingBooking.id)}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          status: editingBooking.status,
          internalNotes: editingBooking.internalNotes,
        }),
      });
      const out = (await res.json()) as { ok: boolean; error?: string };
      if (out.ok) {
        showNotice(true, `Updated ${editingBooking.reference}.`);
        setEditingBooking(null);
        await loadDashboard();
      } else {
        showNotice(false, out.error || 'Update failed.');
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteBooking = async (id: string) => {
    const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    const out = (await res.json()) as { ok: boolean; error?: string };
    if (out.ok) {
      showNotice(true, 'Enquiry deleted from Google Sheets.');
      setConfirmDeleteBookingId(null);
      await loadDashboard();
    } else {
      showNotice(false, out.error || 'Could not delete booking.');
    }
  };

  const openPackageEditor = (pkg: TravelPackage | null) => {
    if (pkg) {
      setEditingPkg({ ...pkg });
      setPkgInclusionsEnText(pkg.inclusionsEn.join('\n'));
      setPkgInclusionsArText(pkg.inclusionsAr.join('\n'));
    } else {
      setEditingPkg({
        id: '',
        slug: 'new-umrah-package',
        type: 'umrah',
        titleEn: '',
        titleAr: '',
        travelPeriodEn: '',
        travelPeriodAr: '',
        priceNgn: null,
        priceNoteEn: 'Per person · Subject to final confirmation',
        priceNoteAr: 'للشخص الواحد · خاضع للتأكيد النهائي',
        summaryEn: '',
        summaryAr: '',
        inclusionsEn: [],
        inclusionsAr: [],
        imageUrl: '/src/assets/images/madinah_nabawi_courtyard_1798395133886.jpg',
        status: 'needs_verification',
        featured: false,
        needsConfirmationLabel: true,
        departureDate: '',
        updatedAt: new Date().toISOString(),
      });
      setPkgInclusionsEnText('');
      setPkgInclusionsArText('');
    }
  };

  const savePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    setSaving(true);
    const payload = {
      ...editingPkg,
      inclusionsEn: pkgInclusionsEnText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      inclusionsAr: pkgInclusionsArText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      const isNew = !editingPkg.id;
      const url = isNew
        ? '/api/admin/packages'
        : `/api/admin/packages/${encodeURIComponent(editingPkg.id)}`;
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(payload),
      });
      const out = (await res.json()) as { ok: boolean; error?: string };
      if (out.ok) {
        showNotice(true, 'Package saved to Google Sheets.');
        setEditingPkg(null);
        await loadDashboard();
        await refreshSite();
      } else {
        showNotice(false, out.error || 'Could not save package.');
      }
    } finally {
      setSaving(false);
    }
  };

  const deletePackage = async (id: string) => {
    const res = await fetch(`/api/admin/packages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    const out = (await res.json()) as { ok: boolean; error?: string };
    if (out.ok) {
      showNotice(true, 'Package removed.');
      setConfirmDeletePkgId(null);
      await loadDashboard();
      await refreshSite();
    } else {
      showNotice(false, out.error || 'Failed to delete package.');
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsDraft) return;
    setSaving(true);
    try {
      const payload: SiteSettings = {
        ...settingsDraft,
        additionalPhones: additionalPhonesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(payload),
      });
      const out = (await res.json()) as { ok: boolean; error?: string };
      if (out.ok) {
        showNotice(true, 'Settings saved to Google Sheets.');
        await loadDashboard();
        await refreshSite();
      } else {
        showNotice(false, out.error || 'Could not save settings.');
      }
    } finally {
      setSaving(false);
    }
  };

  const saveContentItem = async (tabKey: string, item: Record<string, unknown>) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/entity/${tabKey}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(item),
      });
      const out = (await res.json()) as { ok: boolean; error?: string };
      if (out.ok) {
        showNotice(true, 'Content updated in Google Sheets.');
        await loadDashboard();
        await refreshSite();
      } else {
        showNotice(false, out.error || 'Failed to save content.');
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteContentItem = async (tabKey: string, id: string) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/entity/${tabKey}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
      const out = (await res.json()) as { ok: boolean; error?: string };
      if (out.ok) {
        showNotice(true, 'Item deleted from Google Sheets.');
        await loadDashboard();
        await refreshSite();
      } else {
        showNotice(false, out.error || 'Failed to delete item.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F1] flex items-center justify-center text-sm text-[#202824]/70">
        Loading administrator dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#FAF8F1] flex flex-col items-center justify-center p-6 gap-4 text-center">
        <AlertTriangle className="w-8 h-8 text-[#B45309]" />
        <p className="text-sm text-[#202824] max-w-md">{error || 'Unable to load dashboard.'}</p>
        <button
          type="button"
          onClick={() => void loadDashboard()}
          className="px-5 py-2.5 bg-[#064E3B] text-white text-sm font-medium rounded-sm cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const bookings = data.bookings;
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      !bookingSearch.trim() ||
      b.fullName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.reference.toLowerCase().includes(bookingSearch.toLowerCase());
    const matchesType = bookingTypeFilter === 'all' || b.enquiryType === bookingTypeFilter;
    const matchesStatus = bookingStatusFilter === 'all' || b.status === bookingStatusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const stats = [
    { label: 'Total Enquiries', value: bookings.length },
    { label: 'New', value: bookings.filter((b) => b.status === 'new').length },
    { label: 'Pending', value: bookings.filter((b) => b.status === 'pending').length },
    { label: 'Confirmed', value: bookings.filter((b) => b.status === 'confirmed').length },
    { label: 'Completed', value: bookings.filter((b) => b.status === 'completed').length },
    { label: 'Cancelled', value: bookings.filter((b) => b.status === 'cancelled').length },
    {
      label: 'Upcoming Departures',
      value: data.allPackages.filter((p) => p.status === 'active').length,
    },
  ];

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'bookings', label: 'Bookings', icon: <Users className="w-4 h-4" /> },
    { id: 'packages', label: 'Packages', icon: <Package className="w-4 h-4" /> },
    { id: 'content', label: 'Content', icon: <FileText className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F1] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-60 bg-[#022C22] text-[#FAF8F1] shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-[#FAF8F1]/12 space-y-1">
            <p className="font-display text-xl font-semibold text-[#FAF8F1]">
              Al-Hudaa Admin
            </p>
            <p className="text-xs text-[#C6A15B] tabular-nums">RC: {data.settings.cacNumber}</p>
          </div>
          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  tab === item.id
                    ? 'bg-[#064E3B] text-[#FAF8F1]'
                    : 'text-[#FAF8F1]/75 hover:bg-[#064E3B]/45 hover:text-[#FAF8F1]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[#FAF8F1]/12 flex lg:flex-col gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-3 py-2 text-xs text-[#FAF8F1]/80 hover:text-[#C6A15B] cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex items-center gap-2 px-3 py-2 text-xs text-[#FAF8F1]/80 hover:text-[#C6A15B] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-[#202824]/10 px-6 py-4 flex items-center justify-between gap-4">
          <p className="text-sm text-[#202824]/70">
            Admin <span aria-hidden="true">/</span>{' '}
            <span className="font-semibold text-[#022C22] capitalize">{tab}</span>
          </p>
          <button
            type="button"
            onClick={() => void loadDashboard()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#202824]/20 text-[#022C22] hover:bg-[#FAF8F1] rounded-sm cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </header>

        <main className="p-6 max-w-6xl w-full space-y-6">
          {toast && (
            <div
              className={`p-3.5 text-sm border flex items-center gap-2 ${
                toast.ok
                  ? 'bg-white border-[#064E3B] text-[#064E3B]'
                  : 'bg-white border-[#991B1B] text-[#991B1B]'
              }`}
            >
              {toast.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
          )}

          {/* Google Sheets Connection Notice */}
          {!data.sheetsStatus.configured && (
            <div className="bg-white border border-[#C6A15B] p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#022C22]">
                <Database className="w-4 h-4 text-[#C6A15B]" />
                <span>Google Sheets Database Not Connected Yet</span>
              </div>
              <p className="text-xs text-[#202824]/78 leading-relaxed">
                You are viewing preloaded official reference data in read-only mode. To persist
                booking enquiries, package edits, content updates, and settings to your private
                Google Sheet, configure{' '}
                <code className="font-mono">GOOGLE_SHEETS_ID</code>,{' '}
                <code className="font-mono">GOOGLE_SERVICE_ACCOUNT_EMAIL</code>, and{' '}
                <code className="font-mono">GOOGLE_PRIVATE_KEY</code> on the server.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-[#202824]/70 pt-1">
                <span>
                  GOOGLE_SHEETS_ID: {data.sheetsStatus.spreadsheetIdSet ? 'Set' : 'Missing'}
                </span>
                <span>
                  SERVICE_ACCOUNT_EMAIL:{' '}
                  {data.sheetsStatus.serviceEmailSet ? 'Set' : 'Missing'}
                </span>
                <span>
                  PRIVATE_KEY: {data.sheetsStatus.privateKeySet ? 'Set' : 'Missing'}
                </span>
              </div>
            </div>
          )}

          {data.sheetsStatus.configured &&
            data.sheetsStatus.missingTabs &&
            data.sheetsStatus.missingTabs.length > 0 && (
              <div className="bg-white border border-[#C6A15B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#022C22]">
                    <Database className="w-4 h-4 text-[#C6A15B]" />
                    <span>Google Sheet Connected — Tabs Not Initialized Yet</span>
                  </div>
                  <p className="text-xs text-[#202824]/75 leading-relaxed">
                    Missing tabs: {data.sheetsStatus.missingTabs.join(', ')}. Click the button to
                    create these tabs with headers and seed the official agency data.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleInitSheets()}
                  className="px-4 py-2.5 bg-[#064E3B] text-white hover:bg-[#022C22] disabled:opacity-45 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer shrink-0"
                >
                  Initialize &amp; Seed Tabs
                </button>
              </div>
            )}

          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white border border-[#202824]/10 p-4 space-y-1">
                    <p className="text-xs text-[#202824]/60">{s.label}</p>
                    <p className="text-2xl font-semibold text-[#022C22] tabular-nums">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#202824]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-semibold text-[#022C22]">
                    Google Sheets Tabs & Initial Data
                  </h2>
                  <p className="text-xs text-[#202824]/70">
                    Creates headers for Bookings, Packages, WebsiteContent, Testimonials, Gallery,
                    FAQs, Articles, and Settings if empty, and seeds official agency data once.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!data.sheetsStatus.configured || saving}
                  onClick={() => void handleInitSheets()}
                  className="px-4 py-2.5 bg-[#064E3B] text-white hover:bg-[#022C22] disabled:opacity-45 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer"
                >
                  Initialize & Seed Tabs
                </button>
              </div>
            </div>
          )}

          {/* BOOKINGS TAB */}
          {tab === 'bookings' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    placeholder="Search name or reference..."
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#202824]/20 bg-white rounded-sm min-w-[220px]"
                  />
                  <select
                    value={bookingTypeFilter}
                    onChange={(e) => setBookingTypeFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#202824]/20 bg-white rounded-sm"
                  >
                    <option value="all">All Types</option>
                    <option value="umrah">Umrah</option>
                    <option value="hajj">Hajj</option>
                    <option value="hajj_waitlist">Hajj Waitlist</option>
                    <option value="contact">Contact</option>
                  </select>
                  <select
                    value={bookingStatusFilter}
                    onChange={(e) => setBookingStatusFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#202824]/20 bg-white rounded-sm"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="pending">Pending</option>
                    <option value="contacted">Contacted</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <a
                  href="/api/admin/bookings/export"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#064E3B] text-[#064E3B] hover:bg-white rounded-sm whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </a>
              </div>

              <div className="bg-white border border-[#202824]/10 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Reference</th>
                      <th className="py-3 px-4 font-semibold">Name</th>
                      <th className="py-3 px-4 font-semibold">Package / Type</th>
                      <th className="py-3 px-4 font-semibold text-right">Pilgrims</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202824]/8">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-xs text-[#202824]/60">
                          {data.sheetsStatus.configured
                            ? 'No booking enquiries match the current filters.'
                            : 'Connect Google Sheets to receive and manage customer enquiries.'}
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-[#FAF8F1]/60">
                          <td className="py-3 px-4 font-mono text-xs tabular-nums">{b.reference}</td>
                          <td className="py-3 px-4">
                            <p className="font-medium text-[#022C22]">{b.fullName}</p>
                            <p className="text-xs text-[#202824]/60 tabular-nums">{b.phone}</p>
                          </td>
                          <td className="py-3 px-4 text-xs text-[#202824]/80">
                            {b.packageTitle || b.enquiryType}
                          </td>
                          <td className="py-3 px-4 text-right tabular-nums">{b.totalPilgrims}</td>
                          <td className="py-3 px-4 text-xs capitalize">{b.status}</td>
                          <td className="py-3 px-4 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingBooking({ ...b })}
                              className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                            >
                              Manage
                            </button>
                            {confirmDeleteBookingId === b.id ? (
                              <button
                                type="button"
                                onClick={() => void deleteBooking(b.id)}
                                className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteBookingId(b.id)}
                                className="text-[#202824]/50 hover:text-[#991B1B] cursor-pointer"
                                aria-label="Delete enquiry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {editingBooking && (
                <div className="bg-white border border-[#202824]/15 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[#022C22]">
                      Manage Enquiry — {editingBooking.reference}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingBooking(null)}
                      className="text-xs text-[#202824]/60 hover:text-[#022C22] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <p className="text-xs text-[#202824]/75">
                    {editingBooking.fullName} · {editingBooking.phone} · {editingBooking.email || 'no email'} ·{' '}
                    {editingBooking.accommodationRequest || 'no special room request'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">Status</label>
                      <select
                        value={editingBooking.status}
                        onChange={(e) =>
                          setEditingBooking({
                            ...editingBooking,
                            status: e.target.value as BookingStatus,
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      >
                        <option value="new">New</option>
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium mb-1">Internal Notes</label>
                      <textarea
                        rows={2}
                        value={editingBooking.internalNotes}
                        onChange={(e) =>
                          setEditingBooking({ ...editingBooking, internalNotes: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void saveBookingUpdate()}
                    className="px-5 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          )}

          {/* PACKAGES TAB */}
          {tab === 'packages' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#022C22]">
                  Manage Packages
                </h2>
                <button
                  type="button"
                  onClick={() => openPackageEditor(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Package</span>
                </button>
              </div>

              <div className="bg-white border border-[#202824]/10 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Package</th>
                      <th className="py-3 px-4 font-semibold">Type</th>
                      <th className="py-3 px-4 font-semibold text-right">Price (₦)</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202824]/8">
                    {data.allPackages.map((pkg) => (
                      <tr key={pkg.id}>
                        <td className="py-3 px-4 font-medium text-[#022C22]">{pkg.titleEn}</td>
                        <td className="py-3 px-4 text-xs capitalize">{pkg.type}</td>
                        <td className="py-3 px-4 text-right tabular-nums">
                          {formatNaira(pkg.priceNgn, 'en')}
                        </td>
                        <td className="py-3 px-4 text-xs">{pkg.status.replace('_', ' ')}</td>
                        <td className="py-3 px-4 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openPackageEditor(pkg)}
                            className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          {confirmDeletePkgId === pkg.id ? (
                            <button
                              type="button"
                              onClick={() => void deletePackage(pkg.id)}
                              className="text-xs font-semibold text-[#991B1B] cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeletePkgId(pkg.id)}
                              className="text-[#202824]/50 hover:text-[#991B1B] cursor-pointer"
                              aria-label="Delete package"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {editingPkg && (
                <form
                  onSubmit={savePackage}
                  className="bg-white border border-[#202824]/15 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[#022C22]">
                      {editingPkg.id ? `Edit: ${editingPkg.titleEn}` : 'Create Package'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingPkg(null)}
                      className="text-xs text-[#202824]/60 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">Title (English)</label>
                      <input
                        required
                        value={editingPkg.titleEn}
                        onChange={(e) => setEditingPkg({ ...editingPkg, titleEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Title (Arabic)</label>
                      <input
                        required
                        dir="rtl"
                        value={editingPkg.titleAr}
                        onChange={(e) => setEditingPkg({ ...editingPkg, titleAr: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Slug</label>
                      <input
                        required
                        value={editingPkg.slug}
                        onChange={(e) => setEditingPkg({ ...editingPkg, slug: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Price (NGN)</label>
                      <input
                        type="number"
                        value={editingPkg.priceNgn ?? ''}
                        onChange={(e) =>
                          setEditingPkg({
                            ...editingPkg,
                            priceNgn: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Status</label>
                      <select
                        value={editingPkg.status}
                        onChange={(e) =>
                          setEditingPkg({
                            ...editingPkg,
                            status: e.target.value as PackageStatus,
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      >
                        <option value="active">Active (Published)</option>
                        <option value="needs_verification">Needs Verification (Hidden)</option>
                        <option value="sold_out">Sold Out</option>
                        <option value="unpublished">Unpublished</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Departure Date</label>
                      <input
                        type="date"
                        value={editingPkg.departureDate}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, departureDate: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Package Type</label>
                      <select
                        value={editingPkg.type}
                        onChange={(e) =>
                          setEditingPkg({
                            ...editingPkg,
                            type: e.target.value as TravelPackage['type'],
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      >
                        <option value="umrah">Umrah</option>
                        <option value="hajj">Hajj</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Travel Period (EN)</label>
                      <input
                        value={editingPkg.travelPeriodEn}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, travelPeriodEn: e.target.value })
                        }
                        placeholder="e.g. Ramadan 2027"
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Travel Period (AR)</label>
                      <input
                        dir="rtl"
                        value={editingPkg.travelPeriodAr}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, travelPeriodAr: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Price Note (EN)</label>
                      <input
                        value={editingPkg.priceNoteEn}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, priceNoteEn: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Price Note (AR)</label>
                      <input
                        dir="rtl"
                        value={editingPkg.priceNoteAr}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, priceNoteAr: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Image URL</label>
                      <input
                        value={editingPkg.imageUrl}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, imageUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">Summary (English)</label>
                      <textarea
                        rows={2}
                        value={editingPkg.summaryEn}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, summaryEn: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Summary (Arabic)</label>
                      <textarea
                        dir="rtl"
                        rows={2}
                        value={editingPkg.summaryAr}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, summaryAr: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Inclusions (English, one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={pkgInclusionsEnText}
                        onChange={(e) => setPkgInclusionsEnText(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Inclusions (Arabic, one per line)
                      </label>
                      <textarea
                        dir="rtl"
                        rows={4}
                        value={pkgInclusionsArText}
                        onChange={(e) => setPkgInclusionsArText(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 text-xs">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingPkg.featured}
                        onChange={(e) =>
                          setEditingPkg({ ...editingPkg, featured: e.target.checked })
                        }
                      />
                      Featured on homepage
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingPkg.needsConfirmationLabel}
                        onChange={(e) =>
                          setEditingPkg({
                            ...editingPkg,
                            needsConfirmationLabel: e.target.checked,
                          })
                        }
                      />
                      Show “Subject to final confirmation” notice
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={saving || !data.sheetsStatus.configured}
                    className="px-5 py-2.5 bg-[#064E3B] text-white disabled:opacity-45 text-xs font-semibold rounded-sm cursor-pointer"
                  >
                    Save Package to Google Sheets
                  </button>
                </form>
              )}
            </div>
          )}

          {/* CONTENT TAB */}
          {tab === 'content' && (
            <AdminContentManager
              data={data}
              saving={saving}
              onSaveEntity={saveContentItem}
              onDeleteEntity={deleteContentItem}
            />
          )}

          {/* SETTINGS TAB */}
          {tab === 'settings' && settingsDraft && (
            <form
              onSubmit={saveSettings}
              className="bg-white border border-[#202824]/10 p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-display text-2xl font-semibold text-[#022C22]">
                Company & Website Settings
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Company Name</label>
                  <input
                    value={settingsDraft.companyName}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, companyName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">CAC Registration Number</label>
                  <input
                    value={settingsDraft.cacNumber}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, cacNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Main Telephone</label>
                  <input
                    value={settingsDraft.mainPhone}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, mainPhone: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Additional Telephones (comma-separated)
                  </label>
                  <input
                    value={additionalPhonesText}
                    onChange={(e) => setAdditionalPhonesText(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">WhatsApp Number</label>
                  <input
                    value={settingsDraft.whatsappNumber}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Official Email Address</label>
                  <input
                    type="email"
                    value={settingsDraft.email}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium mb-1">Head Office Address</label>
                  <input
                    value={settingsDraft.headOfficeAddress}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, headOfficeAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium mb-1">Branch Office Address</label>
                  <input
                    value={settingsDraft.branchOfficeAddress}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, branchOfficeAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Logo URL</label>
                  <input
                    value={settingsDraft.logoUrl}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, logoUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div className="flex items-center gap-2 pt-5">
                  <input
                    id="hajjOpen"
                    type="checkbox"
                    checked={settingsDraft.hajjRegistrationOpen}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        hajjRegistrationOpen: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="hajjOpen" className="text-sm">
                    Hajj Registration Currently Open
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#202824]/10 space-y-4">
                <h3 className="font-semibold text-[#022C22] text-sm">
                  Bank Transfer Instructions (Leave blank until confirmed)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    placeholder="Bank Name"
                    value={settingsDraft.bankName}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankName: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Account Name"
                    value={settingsDraft.bankAccountName}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankAccountName: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Account Number"
                    value={settingsDraft.bankAccountNumber}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankAccountNumber: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    placeholder="Payment Reference Note"
                    value={settingsDraft.bankPaymentReferenceNote}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        bankPaymentReferenceNote: e.target.value,
                      })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Payment Contact Phone"
                    value={settingsDraft.bankPaymentPhone}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankPaymentPhone: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Payment Instructions (English)"
                    value={settingsDraft.bankInstructionsEn}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankInstructionsEn: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <textarea
                    dir="rtl"
                    rows={2}
                    placeholder="Payment Instructions (Arabic)"
                    value={settingsDraft.bankInstructionsAr}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bankInstructionsAr: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#202824]/10 space-y-4">
                <h3 className="font-semibold text-[#022C22] text-sm">
                  Bilingual Branding, Hours &amp; Hajj Notice
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    dir="rtl"
                    placeholder="Company Name (Arabic)"
                    value={settingsDraft.companyNameAr}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, companyNameAr: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Business Hours (English)"
                    value={settingsDraft.businessHoursEn}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, businessHoursEn: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    dir="rtl"
                    placeholder="Business Hours (Arabic)"
                    value={settingsDraft.businessHoursAr}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, businessHoursAr: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Tagline (English)"
                    value={settingsDraft.taglineEn}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, taglineEn: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Hajj Notice (English)"
                    value={settingsDraft.hajjNoticeEn}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, hajjNoticeEn: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <textarea
                    dir="rtl"
                    rows={2}
                    placeholder="Hajj Notice (Arabic)"
                    value={settingsDraft.hajjNoticeAr}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, hajjNoticeAr: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#202824]/10 space-y-4">
                <h3 className="font-semibold text-[#022C22] text-sm">
                  Social Media Links (Optional — shown in footer when filled)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    placeholder="Facebook URL"
                    value={settingsDraft.socialFacebook}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, socialFacebook: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="Instagram URL"
                    value={settingsDraft.socialInstagram}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, socialInstagram: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="X (Twitter) URL"
                    value={settingsDraft.socialX}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, socialX: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                  <input
                    placeholder="YouTube URL"
                    value={settingsDraft.socialYouTube}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, socialYouTube: e.target.value })
                    }
                    className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#202824]/10 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">SEO Title</label>
                  <input
                    value={settingsDraft.seoTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, seoTitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">SEO Meta Description</label>
                  <input
                    value={settingsDraft.seoDescription}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, seoDescription: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving || !data.sheetsStatus.configured}
                className="px-6 py-3 bg-[#064E3B] text-white hover:bg-[#022C22] disabled:opacity-45 text-sm font-semibold rounded-sm cursor-pointer"
              >
                Save Settings to Google Sheets
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
