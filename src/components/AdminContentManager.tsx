import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  AdminDashboardPayload,
  AnnouncementItem,
  FAQItem,
  GalleryItem,
  GuideArticle,
  Testimonial,
} from '../../shared/types.ts';

type ContentSection = 'announcements' | 'testimonials' | 'faqs' | 'gallery' | 'articles';

interface Props {
  data: AdminDashboardPayload;
  saving: boolean;
  onSaveEntity: (tabKey: string, item: Record<string, unknown>) => Promise<void>;
  onDeleteEntity: (tabKey: string, id: string) => Promise<void>;
}

export function AdminContentManager({ data, saving, onSaveEntity, onDeleteEntity }: Props) {
  const [section, setSection] = useState<ContentSection>('announcements');
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [editingArticle, setEditingArticle] = useState<GuideArticle | null>(null);
  const [sectionsEnJson, setSectionsEnJson] = useState('');
  const [sectionsArJson, setSectionsArJson] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<{ tab: string; id: string } | null>(null);

  const sheetsReady = data.sheetsStatus.configured;

  const tabs: { id: ContentSection; label: string }[] = [
    { id: 'announcements', label: `Copy (${data.content.length})` },
    { id: 'testimonials', label: `Testimonials (${data.testimonials.length})` },
    { id: 'faqs', label: `FAQs (${data.faqs.length})` },
    { id: 'gallery', label: `Gallery (${data.gallery.length})` },
    { id: 'articles', label: `Guides (${data.articles.length})` },
  ];

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    let parsedEn = editingArticle.sectionsEn;
    let parsedAr = editingArticle.sectionsAr;
    try {
      parsedEn = JSON.parse(sectionsEnJson) as { heading: string; body: string }[];
      parsedAr = JSON.parse(sectionsArJson) as { heading: string; body: string }[];
    } catch {
      return;
    }
    await onSaveEntity('articles', {
      ...editingArticle,
      sectionsEn: parsedEn,
      sectionsAr: parsedAr,
    });
    setEditingArticle(null);
  };

  const renderDeleteButton = (tab: string, id: string, label: string) =>
    confirmDelete?.tab === tab && confirmDelete.id === id ? (
      <button
        type="button"
        disabled={!sheetsReady || saving}
        onClick={async () => {
          await onDeleteEntity(tab, id);
          setConfirmDelete(null);
        }}
        className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
      >
        Confirm Delete
      </button>
    ) : (
      <button
        type="button"
        disabled={!sheetsReady || saving}
        onClick={() => setConfirmDelete({ tab, id })}
        className="text-[#202824]/50 hover:text-[#991B1B] disabled:opacity-35 cursor-pointer"
        aria-label={`Delete ${label}`}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#202824]/10 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSection(t.id);
              setConfirmDelete(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm cursor-pointer whitespace-nowrap transition-colors ${
              section === t.id
                ? 'bg-[#064E3B] text-white'
                : 'bg-white border border-[#202824]/15 text-[#202824] hover:border-[#064E3B]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ANNOUNCEMENTS & HOMEPAGE COPY */}
      {section === 'announcements' && (
        <section className="bg-white border border-[#202824]/10 p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#022C22]">
            Homepage Copy &amp; Announcements (EN / AR)
          </h2>
          <div className="divide-y divide-[#202824]/10">
            {data.content.map((item: AnnouncementItem) => (
              <div key={item.id} className="py-4 space-y-3">
                <p className="text-xs font-mono text-[#064E3B]">{item.key}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <textarea
                    rows={2}
                    defaultValue={item.textEn}
                    disabled={!sheetsReady || saving}
                    onBlur={(e) => {
                      if (e.target.value !== item.textEn) {
                        void onSaveEntity('content', { ...item, textEn: e.target.value });
                      }
                    }}
                    className="w-full px-3 py-2 text-xs border border-[#202824]/20 rounded-sm disabled:opacity-60"
                  />
                  <textarea
                    dir="rtl"
                    rows={2}
                    defaultValue={item.textAr}
                    disabled={!sheetsReady || saving}
                    onBlur={(e) => {
                      if (e.target.value !== item.textAr) {
                        void onSaveEntity('content', { ...item, textAr: e.target.value });
                      }
                    }}
                    className="w-full px-3 py-2 text-xs border border-[#202824]/20 rounded-sm disabled:opacity-60"
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#202824]/55">
            Changes save directly to the <code className="font-mono">WebsiteContent</code> tab on
            blur.
          </p>
        </section>
      )}

      {/* TESTIMONIALS CRUD */}
      {section === 'testimonials' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">Testimonials</h2>
            <button
              type="button"
              onClick={() =>
                setEditingTestimonial({
                  id: '',
                  name: '',
                  context: 'Published Client Testimonial',
                  quoteEn: '',
                  quoteAr: '',
                  published: true,
                  sortOrder: data.testimonials.length + 1,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Testimonial</span>
            </button>
          </div>

          <div className="bg-white border border-[#202824]/10 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Name</th>
                  <th className="py-2.5 px-4 font-semibold">Context</th>
                  <th className="py-2.5 px-4 font-semibold">Visible</th>
                  <th className="py-2.5 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202824]/8">
                {data.testimonials.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-4 font-medium text-[#022C22]">{item.name}</td>
                    <td className="py-2.5 px-4 text-xs text-[#202824]/70">{item.context}</td>
                    <td className="py-2.5 px-4 text-xs">{item.published ? 'Yes' : 'Hidden'}</td>
                    <td className="py-2.5 px-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setEditingTestimonial({ ...item })}
                        className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      {renderDeleteButton('testimonials', item.id, item.name)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingTestimonial && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onSaveEntity('testimonials', editingTestimonial as unknown as Record<string, unknown>);
                setEditingTestimonial(null);
              }}
              className="bg-white border border-[#202824]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#022C22]">
                  {editingTestimonial.id ? 'Edit Testimonial' : 'New Testimonial'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="text-xs text-[#202824]/60 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="Client Name"
                  value={editingTestimonial.name}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, name: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  placeholder="Context (e.g. Umrah 2025)"
                  value={editingTestimonial.context}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, context: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  type="number"
                  placeholder="Sort Order"
                  value={editingTestimonial.sortOrder}
                  onChange={(e) =>
                    setEditingTestimonial({
                      ...editingTestimonial,
                      sortOrder: Number(e.target.value || 0),
                    })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea
                  required
                  rows={3}
                  placeholder="Quote (English)"
                  value={editingTestimonial.quoteEn}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, quoteEn: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <textarea
                  dir="rtl"
                  rows={3}
                  placeholder="Quote (Arabic)"
                  value={editingTestimonial.quoteAr}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, quoteAr: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingTestimonial.published}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, published: e.target.checked })
                  }
                />
                Published on website
              </label>
              <button
                type="submit"
                disabled={!sheetsReady || saving}
                className="px-5 py-2 bg-[#064E3B] text-white disabled:opacity-45 text-xs font-semibold rounded-sm cursor-pointer"
              >
                Save Testimonial
              </button>
            </form>
          )}
        </section>
      )}

      {/* FAQS CRUD */}
      {section === 'faqs' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">FAQs</h2>
            <button
              type="button"
              onClick={() =>
                setEditingFaq({
                  id: '',
                  category: 'General',
                  questionEn: '',
                  questionAr: '',
                  answerEn: '',
                  answerAr: '',
                  published: true,
                  sortOrder: data.faqs.length + 1,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add FAQ</span>
            </button>
          </div>

          <div className="bg-white border border-[#202824]/10 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Question</th>
                  <th className="py-2.5 px-4 font-semibold">Category</th>
                  <th className="py-2.5 px-4 font-semibold">Visible</th>
                  <th className="py-2.5 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202824]/8">
                {data.faqs.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-4 font-medium text-[#022C22]">{item.questionEn}</td>
                    <td className="py-2.5 px-4 text-xs text-[#202824]/70">{item.category}</td>
                    <td className="py-2.5 px-4 text-xs">{item.published ? 'Yes' : 'Hidden'}</td>
                    <td className="py-2.5 px-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setEditingFaq({ ...item })}
                        className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      {renderDeleteButton('faqs', item.id, item.questionEn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingFaq && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onSaveEntity('faqs', editingFaq as unknown as Record<string, unknown>);
                setEditingFaq(null);
              }}
              className="bg-white border border-[#202824]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#022C22]">
                  {editingFaq.id ? 'Edit FAQ' : 'New FAQ'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingFaq(null)}
                  className="text-xs text-[#202824]/60 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Question (English)"
                  value={editingFaq.questionEn}
                  onChange={(e) => setEditingFaq({ ...editingFaq, questionEn: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  dir="rtl"
                  placeholder="Question (Arabic)"
                  value={editingFaq.questionAr}
                  onChange={(e) => setEditingFaq({ ...editingFaq, questionAr: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Answer (English)"
                  value={editingFaq.answerEn}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answerEn: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <textarea
                  dir="rtl"
                  rows={3}
                  placeholder="Answer (Arabic)"
                  value={editingFaq.answerAr}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answerAr: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  placeholder="Category"
                  value={editingFaq.category}
                  onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  type="number"
                  placeholder="Sort Order"
                  value={editingFaq.sortOrder}
                  onChange={(e) =>
                    setEditingFaq({ ...editingFaq, sortOrder: Number(e.target.value || 0) })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
                />
              </div>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingFaq.published}
                  onChange={(e) => setEditingFaq({ ...editingFaq, published: e.target.checked })}
                />
                Published on website
              </label>
              <button
                type="submit"
                disabled={!sheetsReady || saving}
                className="px-5 py-2 bg-[#064E3B] text-white disabled:opacity-45 text-xs font-semibold rounded-sm cursor-pointer"
              >
                Save FAQ
              </button>
            </form>
          )}
        </section>
      )}

      {/* GALLERY CRUD */}
      {section === 'gallery' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">Gallery</h2>
            <button
              type="button"
              onClick={() =>
                setEditingGallery({
                  id: '',
                  titleEn: '',
                  titleAr: '',
                  category: 'makkah',
                  imageUrl: '',
                  captionEn: '',
                  captionAr: '',
                  isOfficialGroupPhoto: false,
                  published: true,
                  sortOrder: data.gallery.length + 1,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Photo</span>
            </button>
          </div>

          <div className="bg-white border border-[#202824]/10 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Title</th>
                  <th className="py-2.5 px-4 font-semibold">Category</th>
                  <th className="py-2.5 px-4 font-semibold">Source</th>
                  <th className="py-2.5 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202824]/8">
                {data.gallery.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-4 font-medium text-[#022C22]">{item.titleEn}</td>
                    <td className="py-2.5 px-4 text-xs capitalize">{item.category}</td>
                    <td className="py-2.5 px-4 text-xs">
                      {item.isOfficialGroupPhoto ? 'Official Group' : 'Illustrative'}
                    </td>
                    <td className="py-2.5 px-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setEditingGallery({ ...item })}
                        className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      {renderDeleteButton('gallery', item.id, item.titleEn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingGallery && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onSaveEntity('gallery', editingGallery as unknown as Record<string, unknown>);
                setEditingGallery(null);
              }}
              className="bg-white border border-[#202824]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#022C22]">
                  {editingGallery.id ? 'Edit Gallery Item' : 'New Gallery Item'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingGallery(null)}
                  className="text-xs text-[#202824]/60 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Title (English)"
                  value={editingGallery.titleEn}
                  onChange={(e) => setEditingGallery({ ...editingGallery, titleEn: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  dir="rtl"
                  placeholder="Title (Arabic)"
                  value={editingGallery.titleAr}
                  onChange={(e) => setEditingGallery({ ...editingGallery, titleAr: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <select
                  value={editingGallery.category}
                  onChange={(e) =>
                    setEditingGallery({
                      ...editingGallery,
                      category: e.target.value as GalleryItem['category'],
                    })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                >
                  <option value="makkah">Makkah</option>
                  <option value="madinah">Madinah</option>
                  <option value="architecture">Architecture</option>
                  <option value="accommodation">Accommodation</option>
                  <option value="preparation">Preparation</option>
                  <option value="groups">Agency Groups</option>
                </select>
                <input
                  required
                  placeholder="Image URL (https:// or /src/assets/...)"
                  value={editingGallery.imageUrl}
                  onChange={(e) =>
                    setEditingGallery({ ...editingGallery, imageUrl: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  placeholder="Caption (English)"
                  value={editingGallery.captionEn}
                  onChange={(e) =>
                    setEditingGallery({ ...editingGallery, captionEn: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  dir="rtl"
                  placeholder="Caption (Arabic)"
                  value={editingGallery.captionAr}
                  onChange={(e) =>
                    setEditingGallery({ ...editingGallery, captionAr: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
              </div>
              <div className="flex flex-wrap gap-6 text-xs">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingGallery.isOfficialGroupPhoto}
                    onChange={(e) =>
                      setEditingGallery({
                        ...editingGallery,
                        isOfficialGroupPhoto: e.target.checked,
                      })
                    }
                  />
                  Official agency group photograph
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingGallery.published}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, published: e.target.checked })
                    }
                  />
                  Published on website
                </label>
              </div>
              <button
                type="submit"
                disabled={!sheetsReady || saving}
                className="px-5 py-2 bg-[#064E3B] text-white disabled:opacity-45 text-xs font-semibold rounded-sm cursor-pointer"
              >
                Save Photo
              </button>
            </form>
          )}
        </section>
      )}

      {/* GUIDES / ARTICLES CRUD */}
      {section === 'articles' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">
              Guides &amp; Articles
            </h2>
            <button
              type="button"
              onClick={() => {
                const blank: GuideArticle = {
                  id: '',
                  slug: 'new-guide',
                  category: 'umrah',
                  titleEn: '',
                  titleAr: '',
                  summaryEn: '',
                  summaryAr: '',
                  sectionsEn: [{ heading: 'Section Heading', body: 'Write guide text here.' }],
                  sectionsAr: [{ heading: 'عنوان القسم', body: 'اكتب نص الدليل هنا.' }],
                  published: true,
                  updatedAt: new Date().toISOString(),
                };
                setEditingArticle(blank);
                setSectionsEnJson(JSON.stringify(blank.sectionsEn, null, 2));
                setSectionsArJson(JSON.stringify(blank.sectionsAr, null, 2));
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Guide</span>
            </button>
          </div>

          <div className="bg-white border border-[#202824]/10 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF8F1] border-b border-[#202824]/10 text-xs text-[#202824]/70">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Title</th>
                  <th className="py-2.5 px-4 font-semibold">Category</th>
                  <th className="py-2.5 px-4 font-semibold">Visible</th>
                  <th className="py-2.5 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202824]/8">
                {data.articles.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-4 font-medium text-[#022C22]">{item.titleEn}</td>
                    <td className="py-2.5 px-4 text-xs capitalize">{item.category}</td>
                    <td className="py-2.5 px-4 text-xs">{item.published ? 'Yes' : 'Hidden'}</td>
                    <td className="py-2.5 px-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticle({ ...item });
                          setSectionsEnJson(JSON.stringify(item.sectionsEn, null, 2));
                          setSectionsArJson(JSON.stringify(item.sectionsAr, null, 2));
                        }}
                        className="text-xs font-medium text-[#064E3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      {renderDeleteButton('articles', item.id, item.titleEn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingArticle && (
            <form
              onSubmit={handleSaveArticle}
              className="bg-white border border-[#202824]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#022C22]">
                  {editingArticle.id ? 'Edit Guide' : 'New Guide'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="text-xs text-[#202824]/60 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="Title (English)"
                  value={editingArticle.titleEn}
                  onChange={(e) => setEditingArticle({ ...editingArticle, titleEn: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <input
                  dir="rtl"
                  placeholder="Title (Arabic)"
                  value={editingArticle.titleAr}
                  onChange={(e) => setEditingArticle({ ...editingArticle, titleAr: e.target.value })}
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <select
                  value={editingArticle.category}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      category: e.target.value as GuideArticle['category'],
                    })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                >
                  <option value="umrah">Umrah Guide</option>
                  <option value="hajj">Hajj Guide</option>
                  <option value="preparation">Preparation</option>
                  <option value="resources">Resources</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea
                  rows={2}
                  placeholder="Summary (English)"
                  value={editingArticle.summaryEn}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, summaryEn: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <textarea
                  dir="rtl"
                  rows={2}
                  placeholder="Summary (Arabic)"
                  value={editingArticle.summaryAr}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, summaryAr: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-[#202824]/25 rounded-sm"
                />
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Sections JSON (English — array of heading/body)
                  </label>
                  <textarea
                    rows={6}
                    value={sectionsEnJson}
                    onChange={(e) => setSectionsEnJson(e.target.value)}
                    className="w-full px-3 py-2 font-mono text-xs border border-[#202824]/25 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Sections JSON (Arabic — array of heading/body)
                  </label>
                  <textarea
                    dir="rtl"
                    rows={6}
                    value={sectionsArJson}
                    onChange={(e) => setSectionsArJson(e.target.value)}
                    className="w-full px-3 py-2 font-mono text-xs border border-[#202824]/25 rounded-sm"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingArticle.published}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, published: e.target.checked })
                  }
                />
                Published on website
              </label>
              <button
                type="submit"
                disabled={!sheetsReady || saving}
                className="px-5 py-2 bg-[#064E3B] text-white disabled:opacity-45 text-xs font-semibold rounded-sm cursor-pointer"
              >
                Save Guide
              </button>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
