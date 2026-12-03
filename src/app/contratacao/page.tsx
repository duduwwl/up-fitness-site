import type { Metadata } from "next";
import { Checkout } from "@/components/checkout";

// Página de demonstração: fora do índice, e o endereço oficial é o do domínio principal.
export const metadata: Metadata = {
  alternates: { canonical: "/contratacao/" },
  robots: { index: false, follow: true },
};

export default function ContractPage() {
  return <main id="conteudo"><Checkout /></main>;
}
