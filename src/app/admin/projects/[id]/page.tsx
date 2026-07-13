import { ProjectDetailClient } from "@/components/admin/project-detail-client";

export default function AdminProjectDetailPage({ params }: { params: { id: string } }) {
  return <ProjectDetailClient projectId={params.id} />;
}
