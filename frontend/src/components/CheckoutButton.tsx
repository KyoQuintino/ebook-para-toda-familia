import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { Ebook } from "@/lib/types";

interface CheckoutButtonProps {
  ebook: Ebook;
  label?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export default function CheckoutButton({ ebook, label = "Comprar e-book", size = "default", className }: CheckoutButtonProps) {
  const checkoutUrl = ebook.hotmart_url || ebook.kiwify_url;
  const handleClick = () => {
    if (!checkoutUrl) {
      toast.info("Compra ainda não disponível", {
        description: "O link de pagamento deste título ainda não foi cadastrado.",
      });
      return;
    }
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <button type="button" onClick={handleClick} data-testid={`checkout-button-${ebook.id}`} className={cn(buttonVariants({ size }), "gap-2", className)}>
      <ShoppingBag className="size-4" aria-hidden />
      {label}
    </button>
  );
}
