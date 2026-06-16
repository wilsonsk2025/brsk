import { ReactNode } from "react";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

interface PublicLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export default function PublicLayout({ children, title, description }: PublicLayoutProps) {
  // Basic SEO via document title
  if (title) {
    document.title = `${title} | SK Empilhadeiras`;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
