import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import ClerkAuthProvider from "@/components/auth/ClerkAuthProvider";
import SiteLayout from "@/components/layout/SiteLayout";
import Home from "@/pages/Home";
import Sobre from "@/pages/Sobre";
import Loja from "@/pages/Loja";
import Livro from "@/pages/Livro";
import Galeria from "@/pages/Galeria";
import Faq from "@/pages/Faq";
import Contato from "@/pages/Contato";
import Painel from "@/pages/Painel";
import SignInPage from "@/pages/SignInPage";
import SignUpPage from "@/pages/SignUpPage";

// One <Route> per page in src/pages; BrowserRouter already wraps this in main.tsx.
export default function App() {
  return (
    <ClerkAuthProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/loja" element={<Loja />} />
          <Route path="/livro/:id" element={<Livro />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" richColors />
    </ClerkAuthProvider>
  );
}
