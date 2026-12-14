import type { Price } from "../types";

interface PriceTagProps {
  price: Price;
  /** Tamaño de la cifra; por defecto el de las tarjetas de plan. */
  size?: "plan" | "compact";
}

/** Precio «Desde 300 USD» con su nota debajo. */
export function PriceTag({ price, size = "plan" }: PriceTagProps) {
  return (
    <p className={size === "compact" ? "price price-sm" : "price"}>
      <span className="from">{price.prefix}</span>
      {price.amount}
      <span className="cur">{price.currency}</span>
      <small>{price.note}</small>
    </p>
  );
}
