import { useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogIn, ShieldCheck, LayoutDashboard, Lock } from "lucide-react";
import { useLocation } from "wouter";

export default function AdminLogin() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // If already authenticated as admin, redirect to admin dashboard
  useEffect(() => {
    if (!loading && isAuthenticated && user?.role === "admin") {
      setLocation("/admin");
    }
  }, [loading, isAuthenticated, user, setLocation]);

  const handleLogin = () => {
    window.location.href = getLoginUrl();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#D32F2F] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Already authenticated but not admin
  if (isAuthenticated && user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-sm w-full bg-white/[0.05] border border-white/10 rounded-3xl p-10 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-5">
            <Lock size={24} className="text-red-400" />
          </div>
          <h2 className="text-xl font-black text-white mb-2">Acesso Restrito</h2>
          <p className="text-gray-400 text-sm mb-6">
            Sua conta não tem permissão de acesso ao painel administrativo SK.
            Entre em contato com o administrador.
          </p>
          <Button
            variant="outline"
            onClick={() => setLocation("/")}
            className="border-white/10 text-white hover:bg-white/5"
          >
            Voltar ao site
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden flex items-center justify-center px-4">
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, #D32F2F 0%, transparent 40%), radial-gradient(circle at 80% 20%, #1e293b 0%, transparent 50%)",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo & Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D32F2F] mb-5 shadow-lg shadow-[#D32F2F]/30">
            <LayoutDashboard size={28} className="text-white" />
          </div>
          <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-3">
            Painel Administrativo
          </Badge>
          <h1
            className="text-3xl font-black text-white mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            SK Empilhadeiras
          </h1>
          <p className="text-gray-400 text-sm">
            Acesse o painel de gestão do site e catálogos.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/[0.05] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6 p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
            <ShieldCheck size={20} className="text-[#10b981] shrink-0" />
            <div>
              <p className="text-white text-sm font-semibold">Autenticação segura</p>
              <p className="text-gray-500 text-xs mt-0.5">
                O acesso é protegido por autenticação OAuth. Apenas administradores autorizados têm acesso.
              </p>
            </div>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold py-3 gap-3 text-base shadow-lg shadow-[#D32F2F]/20 transition-all duration-200 active:scale-[0.97]"
          >
            <LogIn size={18} />
            Entrar no Painel Admin
          </Button>

          <p className="text-gray-600 text-xs text-center mt-4">
            Acesso exclusivo para administradores SK Empilhadeiras.
          </p>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <button
            onClick={() => setLocation("/")}
            className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
          >
            ← Voltar ao site
          </button>
        </div>
      </div>
    </div>
  );
}
