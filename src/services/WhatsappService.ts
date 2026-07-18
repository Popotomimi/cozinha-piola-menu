import type { Product, Extra, Customer } from "../types";
import { formatCurrency } from "../utils/calculateTotal";

const WHATSAPP_NUMBER = "5491154711032";

function generateWhatsappMessage(
  products: readonly Product[],
  extras: readonly Extra[],
  productQuantities: Record<string, number>,
  extraQuantities: Record<string, number>,
  customer: Customer,
  total: number,
): string {
  const sections: string[] = [];

  sections.push("\u{1F35B} NUEVO PEDIDO");

  const productLines = products
    .filter((p) => (productQuantities[p.id] || 0) > 0)
    .map((p) => `\u2022 ${p.name} x${productQuantities[p.id]}`);

  if (productLines.length > 0) {
    sections.push(`FEIJOADAS\n\n${productLines.join("\n")}`);
  }

  const extraLines = extras
    .filter((e) => (extraQuantities[e.id] || 0) > 0)
    .map((e) => `\u2022 ${e.name} x${extraQuantities[e.id]}`);

  if (extraLines.length > 0) {
    sections.push(`EXTRAS\n\n${extraLines.join("\n")}`);
  }

  const customerLines = [
    "DATOS DEL CLIENTE",
    "",
    `Nombre: ${customer.name}`,
    `Teléfono: ${customer.phone}`,
    `Dirección: ${customer.address}`,
    `Forma de pago: ${customer.paymentMethod}`,
    `Observaciones: ${customer.observation || "Ninguna"}`,
  ];
  sections.push(customerLines.join("\n"));

  sections.push(`TOTAL\n\n${formatCurrency(total)}`);

  sections.push("Pedido enviado desde el men\u00FA online de Cozinha Piola.");

  return sections.join("\n\n---\n\n");
}

function sendWhatsapp(
  products: readonly Product[],
  extras: readonly Extra[],
  productQuantities: Record<string, number>,
  extraQuantities: Record<string, number>,
  customer: Customer,
  total: number,
): void {
  const message = generateWhatsappMessage(
    products,
    extras,
    productQuantities,
    extraQuantities,
    customer,
    total,
  );
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}

export { sendWhatsapp };
