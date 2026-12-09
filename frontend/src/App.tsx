import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import SiteLayout from "@/components/layout/SiteLayout";
import Home from "@/pages/Home";
import Sobre from "@/pages/Sobre";
import Loja from "@/pages/Loja";
import Livro from "@/pages/Livro";
import Galeria from "@/pages/Galeria";
import Faq from "@/pages/Faq";

export default function App() {
  return (
    <>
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
    </>
  );
}
