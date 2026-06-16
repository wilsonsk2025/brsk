import DashboardLayout from "@/components/DashboardLayout";
import AdminGuard from "@/components/AdminGuard";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  return (
    <AdminGuard>
      <DashboardLayout>
        <div className="p-8">
          <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">Dashboard</Badge>
          <h1 className="text-3xl font-black text-gray-900">Em desenvolvimento</h1>
          <p className="text-gray-500 mt-2">Esta seção do painel será disponibilizada em breve.</p>
        </div>
      </DashboardLayout>
    </AdminGuard>
  );
}
