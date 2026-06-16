import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import AdminGuard from "@/components/AdminGuard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { UserCog, UserX, UserPlus, ShieldCheck, AlertCircle, Mail } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

function AdminUsuariosContent() {
  const { user: currentUser } = useAuth();
  const [email, setEmail] = useState("");

  const utils = trpc.useUtils();

  const { data: admins, isLoading } = trpc.adminUsers.listAdmins.useQuery();

  const promote = trpc.adminUsers.promoteByEmail.useMutation({
    onSuccess: (data) => {
      toast.success(`${data.name || data.email} agora é administrador!`);
      setEmail("");
      utils.adminUsers.listAdmins.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const revoke = trpc.adminUsers.revokeAdmin.useMutation({
    onSuccess: () => {
      toast.success("Acesso de admin removido.");
      utils.adminUsers.listAdmins.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handlePromote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Informe o e-mail.");
    promote.mutate({ email: email.trim().toLowerCase() });
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">Gestão de Acesso</Badge>
          <h1 className="text-3xl font-black text-gray-900">Administradores</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gerencie quem tem acesso ao painel administrativo SK.
          </p>
        </div>

        {/* Add Admin Form */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center">
              <UserPlus size={18} className="text-[#D32F2F]" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Adicionar Administrador</h2>
              <p className="text-xs text-gray-500">O usuário precisa ter feito login no site ao menos uma vez.</p>
            </div>
          </div>

          <form onSubmit={handlePromote} className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="admin-email" className="sr-only">E-mail do usuário</Label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="email@empresa.com.br"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2 shrink-0"
              disabled={promote.isPending}
            >
              <UserPlus size={15} />
              {promote.isPending ? "Adicionando..." : "Adicionar"}
            </Button>
          </form>

          <div className="mt-4 flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <AlertCircle size={15} className="text-amber-600 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700">
              O usuário deve ter acessado o site e feito login com sua conta Manus ao menos uma vez para que o e-mail esteja registrado no sistema.
            </p>
          </div>
        </div>

        {/* Admins List */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#D32F2F]" />
            <h2 className="font-bold text-gray-900">Administradores Ativos</h2>
            {admins && (
              <Badge className="ml-auto bg-gray-100 text-gray-600 border-gray-200 text-xs">
                {admins.length}
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="p-8 text-center">
              <div className="w-6 h-6 border-2 border-[#D32F2F] border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : admins && admins.length > 0 ? (
            <ul className="divide-y divide-gray-50">
              {admins.map((admin) => {
                const isMe = admin.id === currentUser?.id;
                return (
                  <li key={admin.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-[#D32F2F]/10 flex items-center justify-center shrink-0">
                      <UserCog size={18} className="text-[#D32F2F]" />
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 text-sm truncate">
                          {admin.name || "Sem nome"}
                        </p>
                        {isMe && (
                          <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 text-[10px] py-0">
                            Você
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{admin.email || "—"}</p>
                    </div>
                    {/* Date */}
                    <p className="text-xs text-gray-400 shrink-0 hidden sm:block">
                      Desde {new Date(admin.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                    {/* Revoke */}
                    {!isMe && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 gap-1.5 shrink-0"
                        onClick={() => {
                          if (confirm(`Remover acesso de admin de ${admin.name || admin.email}?`)) {
                            revoke.mutate({ userId: admin.id });
                          }
                        }}
                        disabled={revoke.isPending}
                      >
                        <UserX size={14} />
                        Remover
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-8 text-center text-gray-400 text-sm">
              Nenhum administrador encontrado.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function AdminUsuarios() {
  return (
    <AdminGuard>
      <AdminUsuariosContent />
    </AdminGuard>
  );
}
