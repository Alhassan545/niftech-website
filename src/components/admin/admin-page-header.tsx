"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  createHref?: string;
  createLabel?: string;
}

export function AdminPageHeader({
  title,
  description,
  createHref,
  createLabel = "Create New",
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">{title}</h1>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      {createHref && (
        <Link href={createHref}>
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            {createLabel}
          </Button>
        </Link>
      )}
    </div>
  );
}
