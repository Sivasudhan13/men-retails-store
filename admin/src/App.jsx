import { useEffect, useState } from 'react';
import {
  Plus,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Pencil,
  Trash2,
  Store,
  Instagram,
  Phone,
  Mail,
  MapPin,
  RefreshCw
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
const STOREFRONT_BASE =
  import.meta.env.VITE_STOREFRONT_URL || 'http://localhost:5174';

const EMPTY_FORM = {
  brandName: '',
  slug: '',
  niche: 'jerseys',
  tagline: 'More Than A Game.',
  phone: '',
  email: '',
  address: '',
  location: '',
  instagramHandle: '',
  instagramUrl: ''
};

const NICHE_OPTIONS = [
  {
    id: 'jerseys',
    label: 'Football Jerseys',
    desc: 'Jerseys, Vintage, Retro, Training'
  },
  {
    id: 'ladies',
    label: 'Ladies Fashion',
    desc: 'Ethnic Wear, Sarees, Kurtis, 2-Set, 3-Set'
  },
  {
    id: 'mens',
    label: "Men's Fashion",
    desc: 'Shirts, T-Shirts, Pants, Polos'
  },
  {
    id: 'kids',
    label: 'Kids Wear',
    desc: 'Boys, Girls, Kids Ethnic, Co-ords'
  },
  {
    id: 'family',
    label: 'Family Store (All)',
    desc: "Men's + Ladies + Kids combined"
  }
];

function toSlug(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_-]/g, '');
}

export default function App() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSlug, setEditingSlug] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [copiedSlug, setCopiedSlug] = useState('');

  async function fetchBrands() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/brands`);
      const data = await res.json();
      if (data.success) {
        setBrands(data.brands || []);
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Could not reach backend API. Make sure backend is running on port 5001.'
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBrands();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'brandName' && !editingSlug) {
        next.slug = toSlug(value);
        if (!prev.instagramHandle) {
          next.instagramHandle = value ? `@${toSlug(value)}` : '';
        }
      }
      return next;
    });
  }

  function startEdit(brand) {
    setEditingSlug(brand.slug);
    setForm({
      brandName: brand.brandName || '',
      slug: brand.slug || '',
      niche: brand.niche || 'jerseys',
      tagline: brand.tagline || 'More Than A Game.',
      phone: brand.phone || '',
      email: brand.email || '',
      address: brand.address || '',
      location: brand.location || '',
      instagramHandle: brand.instagramHandle || '',
      instagramUrl: brand.instagramUrl || ''
    });
    setStatusMsg({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setEditingSlug('');
    setForm(EMPTY_FORM);
    setStatusMsg({ type: '', text: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const isEdit = Boolean(editingSlug);
      const url = isEdit
        ? `${API_BASE}/admin/brands/${encodeURIComponent(editingSlug)}`
        : `${API_BASE}/admin/brands`;

      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to save brand demo');
      }

      setStatusMsg({
        type: 'success',
        text: isEdit
          ? `Updated "${data.brand.brandName}"! Live link /${data.brand.slug} is updated.`
          : `Created "${data.brand.brandName}"! Ready to share /${data.brand.slug}.`
      });

      await fetchBrands();
      if (!isEdit) {
        setForm(EMPTY_FORM);
      } else {
        setEditingSlug('');
        setForm(EMPTY_FORM);
      }
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug) {
    if (!window.confirm(`Delete client demo "/${slug}"?`)) return;
    try {
      const res = await fetch(`${API_BASE}/admin/brands/${encodeURIComponent(slug)}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        if (editingSlug === slug) resetForm();
        await fetchBrands();
      }
    } catch {
      // Ignore
    }
  }

  function getShareUrl(slug) {
    return `${STOREFRONT_BASE}/${slug}`;
  }

  async function copyLink(slug) {
    const url = getShareUrl(slug);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(''), 1800);
    } catch {
      window.prompt('Copy this shareable link:', url);
    }
  }

  async function shareBrand(brand) {
    const url = getShareUrl(brand.slug);
    const shareText = `Check out the live demo storefront for ${brand.brandName}: ${url}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${brand.brandName} — Live Storefront Demo`,
          text: shareText,
          url
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await copyLink(brand.slug);
  }

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-[#111111]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E5E2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-white">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold uppercase tracking-[0.14em] sm:text-lg">
                Client Demo Admin Studio
              </h1>
              <p className="text-xs text-[#666666]">
                Create, update &amp; share white-labeled storefront links (`/{'{slug}'}`)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchBrands}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E2] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] hover:border-[#111111]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Left: Create / Edit Form */}
        <section className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E5E5E2] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between border-b border-[#ECECE9] pb-4">
              <div>
                <span className="inline-block rounded-full bg-[#D7EFE0] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#143D28]">
                  {editingSlug ? 'Edit Mode' : 'New Client Demo'}
                </span>
                <h2 className="mt-1.5 text-xl font-extrabold uppercase tracking-tight">
                  {editingSlug ? `Update /${editingSlug}` : 'Add Brand Demo'}
                </h2>
              </div>
              {editingSlug && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-bold uppercase tracking-[0.12em] text-[#666666] underline hover:text-[#111111]"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                  Brand Name *
                </label>
                <input
                  required
                  name="brandName"
                  value={form.brandName}
                  onChange={handleChange}
                  placeholder="e.g. WHITE HOUSE"
                  className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm font-semibold focus:border-[#1B4332] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                  Shareable URL Slug *
                </label>
                <div className="flex items-center overflow-hidden rounded-lg border border-[#D8D8D4] bg-[#FAFAFA]">
                  <span className="border-r border-[#E5E5E2] bg-[#F0F0EE] px-3 py-2.5 text-xs font-semibold text-[#666666]">
                    /
                  </span>
                  <input
                    required
                    disabled={Boolean(editingSlug)}
                    name="slug"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, slug: toSlug(e.target.value) }))
                    }
                    placeholder="white_house"
                    className="w-full bg-transparent px-3 py-2.5 text-sm font-bold text-[#1B4332] focus:outline-none disabled:opacity-70"
                  />
                </div>
                {form.slug && (
                  <p className="mt-1 text-[11px] text-[#666666]">
                    Live Link:{' '}
                    <span className="font-semibold text-[#111111]">
                      {getShareUrl(form.slug)}
                    </span>
                  </p>
                )}
              </div>

              {/* Clickable Storefront Category Niche Selector */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                  Storefront Category Preset *
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {NICHE_OPTIONS.map((opt) => {
                    const active = form.niche === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, niche: opt.id }))}
                        className={`rounded-xl border p-3 text-left transition-all ${
                          opt.id === 'family' ? 'sm:col-span-2' : ''
                        } ${
                          active
                            ? 'border-[#1B4332] bg-[#F2FAF5] ring-1 ring-[#1B4332]'
                            : 'border-[#E5E5E2] bg-[#FAFAFA] hover:border-[#111111]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold uppercase tracking-[0.06em] text-[#111111]">
                            {opt.label}
                          </span>
                          {active && (
                            <span className="h-2 w-2 rounded-full bg-[#1B4332]" />
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#666666]">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Phone / WhatsApp
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="919876543210"
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Email ID
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="concierge@brand.com"
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Address
                  </label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="42 Stadium Road"
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Location / City
                  </label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Bengaluru, India"
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Instagram Handle
                  </label>
                  <input
                    name="instagramHandle"
                    value={form.instagramHandle}
                    onChange={handleChange}
                    placeholder="@white_house._"
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Instagram URL
                  </label>
                  <input
                    name="instagramUrl"
                    value={form.instagramUrl}
                    onChange={handleChange}
                    placeholder="https://www.instagram.com/..."
                    className="w-full rounded-lg border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {statusMsg.text && (
                <div
                  className={`rounded-lg border p-3 text-xs font-semibold ${
                    statusMsg.type === 'error'
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-[#BFE3CD] bg-[#D7EFE0]/60 text-[#143D28]'
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2D6A4F] disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                {saving
                  ? 'Saving...'
                  : editingSlug
                  ? 'Update Brand Demo'
                  : 'Add & Generate Share Link'}
              </button>
            </form>
          </div>
        </section>

        {/* Right: Created Client Demos & Share Actions */}
        <section className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold uppercase tracking-tight">
              Shareable Client Storefronts ({brands.length})
            </h2>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-44 animate-pulse rounded-2xl bg-white" />
              ))}
            </div>
          ) : brands.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E5E2] bg-white p-12 text-center">
              <p className="text-lg font-bold">No client demos created yet</p>
              <p className="mt-1 text-sm text-[#666666]">
                Use the form on the left to add a brand name and generate a shareable
                link.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {brands.map((brand) => {
                const shareUrl = getShareUrl(brand.slug);
                const isCopied = copiedSlug === brand.slug;
                return (
                  <div
                    key={brand._id}
                    className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECECE9] pb-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-xl font-extrabold uppercase tracking-tight text-[#111111]">
                            {brand.brandName}
                          </h3>
                          <span className="rounded-full bg-[#D7EFE0] px-2.5 py-0.5 text-[11px] font-bold text-[#143D28]">
                            /{brand.slug}
                          </span>
                          <span className="rounded-full bg-[#F0F0EE] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#444444]">
                            {NICHE_OPTIONS.find((n) => n.id === brand.niche)?.label ||
                              'Football Jerseys'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#666666]">
                          Shareable URL:{' '}
                          <a
                            href={shareUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[#1B4332] underline-offset-2 hover:underline"
                          >
                            {shareUrl}
                          </a>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyLink(brand.slug)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D8D4] bg-[#FAFAFA] px-3.5 py-2 text-xs font-bold text-[#111111] hover:border-[#111111]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#1B4332]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> Copy Link
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => shareBrand(brand)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2 text-xs font-bold text-white hover:bg-[#2D6A4F]"
                        >
                          <Share2 className="h-3.5 w-3.5" /> Share
                        </button>

                        <a
                          href={shareUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#333333]"
                        >
                          Open <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs text-[#555555] sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span>{brand.phone || 'Not set'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span className="truncate">{brand.email || 'Not set'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span className="truncate">
                          {[brand.address, brand.location].filter(Boolean).join(', ') ||
                            'Not set'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Instagram className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span className="truncate">
                          {brand.instagramHandle || 'Not set'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#ECECE9] pt-3">
                      <button
                        type="button"
                        onClick={() => startEdit(brand)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-[#111111] hover:bg-[#F5F5F3]"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(brand.slug)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
