import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";

export default function Parceiros() {
  return (
    <PublicLayout title="Parceiros">
      <section className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">Parceiros</Badge>
          <h1 className="text-4xl font-black text-gray-900">Em construção</h1>
          <p className="text-gray-500 mt-2">Esta página será disponibilizada em breve.</p>
        </div>
      </section>
    </PublicLayout>
  );
}
