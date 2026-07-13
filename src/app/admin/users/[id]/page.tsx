import { EmployeeDetailClient } from "@/components/admin/employee-detail-client";

export default function AdminEmployeeDetailPage({ params }: { params: { id: string } }) {
  return <EmployeeDetailClient employeeId={params.id} />;
}
