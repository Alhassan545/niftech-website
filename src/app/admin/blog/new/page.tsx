"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { blogPostSchema, type BlogPostFormData } from "@/lib/validations";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Save, Eye } from "lucide-react";

export default function NewBlogPostPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: { published: false, featured: false, tags: [] },
  });

  async function onSubmit(data: BlogPostFormData) {
    const res = await fetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      alert("Blog post saved successfully!");
      window.location.href = "/admin/blog";
    } else {
      const err = await res.json();
      alert("Error: " + (err.error || "Failed to save"));
    }
  }

  return (
    <div>
      <AdminPageHeader title="New Blog Post" description="Create a new article for the NIFTECH blog." />

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Title *</label>
            <input {...register("title")} className="input-field" placeholder="Article title" />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Slug *</label>
              <input {...register("slug")} className="input-field" placeholder="article-url-slug" />
              {errors.slug && <p className="text-xs text-red-500 mt-1">{errors.slug.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Category *</label>
              <select {...register("category")} className="input-field bg-white">
                <option value="">Select category</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="IT Solutions">IT Solutions</option>
                <option value="Cloud Security">Cloud Security</option>
                <option value="Industry Insights">Industry Insights</option>
                <option value="Company News">Company News</option>
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Excerpt *</label>
            <textarea {...register("excerpt")} rows={2} className="input-field resize-none" placeholder="Brief summary for blog listing..." />
            {errors.excerpt && <p className="text-xs text-red-500 mt-1">{errors.excerpt.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Content *</label>
            <textarea {...register("content")} rows={12} className="input-field resize-y font-mono text-xs" placeholder="Full article content (Markdown supported)..." />
            {errors.content && <p className="text-xs text-red-500 mt-1">{errors.content.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Cover Image URL</label>
              <input {...register("coverImage")} className="input-field" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Read Time</label>
              <input {...register("readTime")} className="input-field" placeholder="5 min read" />
            </div>
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register("published")} className="rounded border-gray-300" />
              <span className="text-navy-900 font-medium">Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register("featured")} className="rounded border-gray-300" />
              <span className="text-navy-900 font-medium">Featured</span>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 h-10 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md transition-all disabled:opacity-60"
          >
            <Save className="w-4 h-4" /> Save Post
          </button>
          <button type="button" className="inline-flex items-center gap-2 px-6 h-10 rounded-lg text-sm font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
            <Eye className="w-4 h-4" /> Preview
          </button>
        </div>
      </form>
    </div>
  );
}
