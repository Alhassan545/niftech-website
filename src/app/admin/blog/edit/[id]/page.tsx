"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Save, ArrowLeft, Loader2 } from "lucide-react";

export default function EditBlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", category: "",
    coverImage: "", readTime: "", published: false, featured: false,
  });

  useEffect(() => {
    fetch("/api/admin/blog").then(r => r.json()).then((posts) => {
      const post = posts.find((p: { id: string }) => p.id === params.id);
      if (post) {
        setForm({
          title: post.title || "", slug: post.slug || "", excerpt: post.excerpt || "",
          content: post.content || "", category: post.category || "",
          coverImage: post.coverImage || "", readTime: post.readTime || "",
          published: post.published, featured: post.featured,
        });
      }
      setLoading(false);
    });
  }, [params.id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch(`/api/admin/blog/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) {
      alert("Post updated!");
      router.push("/admin/blog");
    } else {
      alert("Failed to update");
    }
  }

  if (loading) return <div className="flex items-center gap-2 py-12 justify-center"><Loader2 className="w-5 h-5 animate-spin text-gray-400" /> Loading...</div>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.push("/admin/blog")} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><ArrowLeft className="w-4 h-4" /></button>
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Edit Blog Post</h1>
          <p className="text-sm text-gray-500">Update post content and settings.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="max-w-4xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Title</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Slug</label>
              <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="input-field bg-white">
                <option value="">Select</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="IT Solutions">IT Solutions</option>
                <option value="Cloud Security">Cloud Security</option>
                <option value="Industry Insights">Industry Insights</option>
                <option value="Company News">Company News</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Excerpt</label>
            <textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Content</label>
            <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={12} className="input-field resize-y font-mono text-xs" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Cover Image URL</label>
              <input value={form.coverImage} onChange={e => setForm(f => ({ ...f, coverImage: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Read Time</label>
              <input value={form.readTime} onChange={e => setForm(f => ({ ...f, readTime: e.target.value }))} className="input-field" />
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.published} onChange={e => setForm(f => ({ ...f, published: e.target.checked }))} className="rounded border-gray-300" />
              <span className="text-navy-900 font-medium">Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} className="rounded border-gray-300" />
              <span className="text-navy-900 font-medium">Featured</span>
            </label>
          </div>
        </div>
        <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 h-10 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md transition-all disabled:opacity-60">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Update Post
        </button>
      </form>
    </div>
  );
}
