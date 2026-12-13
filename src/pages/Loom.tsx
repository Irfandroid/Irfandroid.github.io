import { Bag, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { loomProducts } from "../data/loom";
import { useTitle } from "../lib/useTitle";

type Line = { id: string; qty: number };

const STORAGE_KEY = "loom-cart-v1";
const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const byId = new Map(loomProducts.map((product) => [product.id, product]));

function loadCart(): Line[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line): line is Line =>
          typeof line === "object" &&
          line !== null &&
          typeof (line as Line).id === "string" &&
          typeof (line as Line).qty === "number" &&
          byId.has((line as Line).id),
      )
      .map((line) => ({ id: line.id, qty: Math.min(9, Math.max(1, Math.round(line.qty))) }));
  } catch {
    return [];
  }
}

export function Loom() {
  useTitle("Loom - Muhamad Irfan Afriyansyah");
  const [cart, setCart] = useState<Line[]>(loadCart);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [checkoutNote, setCheckoutNote] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const count = cart.reduce((total, line) => total + line.qty, 0);
  const subtotal = cart.reduce(
    (total, line) => total + (byId.get(line.id)?.price ?? 0) * line.qty,
    0,
  );
  const lines = cart
    .map((line) => ({ ...line, product: byId.get(line.id)! }))
    .filter((line) => line.product);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage can be blocked; the cart still works for this visit.
    }
  }, [cart]);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
      if (event.key === "Tab") {
        const nodes = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("button") ?? []);
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      cartButtonRef.current?.focus();
    };
  }, [open]);

  const add = (id: string) => {
    const product = byId.get(id);
    setCart((current) => {
      const found = current.find((line) => line.id === id);
      if (found) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(9, line.qty + 1) } : line,
        );
      }
      return [...current, { id, qty: 1 }];
    });
    setStatus(product ? `${product.name} ditambahkan ke tas.` : "Ditambahkan ke tas.");
  };

  const setQty = (id: string, qty: number) => {
    setCart((current) =>
      current.map((line) => (line.id === id ? { ...line, qty: Math.max(1, Math.min(9, qty)) } : line)),
    );
  };

  const remove = (id: string) => {
    setCart((current) => current.filter((line) => line.id !== id));
  };

  const close = () => setOpen(false);

  const goToCollection = () => {
    close();
    document.getElementById("koleksi")?.scrollIntoView({ block: "start" });
  };

  return (
    <main id="konten" className="loom min-h-[100dvh] bg-[#F4F1E8] text-[#171A16]">
      <div className="bg-[#173D2C] px-5 py-2 text-center font-mono text-[10px] tracking-[0.08em] text-[#F4F1E8] md:text-[11px]">
        Katalog konsep. Harga contoh, tanpa pembayaran.
      </div>

      <header className="sticky top-0 z-40 border-b border-[#D9D3C2] bg-[#F4F1E8]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
          <a href="#atas" className="text-lg font-semibold tracking-[0.32em]">
            LOOM
          </a>
          <div className="flex items-center gap-5">
            <a href="#koleksi" className="hidden text-sm text-[#5E5B50] hover:text-[#171A16] sm:block">
              Koleksi
            </a>
            <button
              ref={cartButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Buka tas, ${count} item`}
              className="inline-flex h-11 items-center gap-2 border border-[#173D2C] px-4 text-sm transition-colors duration-150 ease-out hover:bg-[#173D2C] hover:text-[#F4F1E8]"
            >
              <Bag size={16} weight="regular" />
              Tas
              <span className="font-mono text-xs">{count}</span>
            </button>
          </div>
        </div>
      </header>

      <section
        id="atas"
        className="mx-auto grid max-w-[1200px] gap-10 px-5 pt-12 pb-16 md:grid-cols-12 md:items-center md:px-8 md:pt-20 md:pb-24"
      >
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5B50]">
            Arsip songket, 2026
          </p>
          <h1 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.035em]">
            Enam lembar songket dari arsip.
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#5E5B50]">
            Katalog konsep dengan harga contoh. Keranjang bekerja, tetapi tidak ada pembayaran.
          </p>
          <a
            href="#koleksi"
            className="mt-8 inline-flex h-11 items-center bg-[#173D2C] px-5 text-sm text-[#F4F1E8] transition-colors duration-150 ease-out hover:bg-[#0F2A1D]"
          >
            Lihat koleksi
          </a>
        </div>
        <div className="md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden bg-[#E9E4D7]">
            <img
              src="/motif/real/real-02.jpg"
              alt="Kain songket biru gelap dengan motif geometris dan benang emas"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="koleksi" className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8 md:pb-28">
        <div className="flex items-baseline justify-between gap-4 border-t border-[#D9D3C2] pt-6">
          <h2 className="text-2xl tracking-[-0.02em]">Koleksi</h2>
          <p className="text-sm text-[#5E5B50]">6 lembar</p>
        </div>
        <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm text-[#173D2C]">
          {status}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {loomProducts.map((product) => (
            <article key={product.id}>
              <div className="aspect-[4/5] overflow-hidden bg-[#E9E4D7]">
                <img
                  src={product.image}
                  alt={`Kain songket ${product.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base">{product.name}</h3>
                  <p className="mt-0.5 text-xs text-[#5E5B50]">{product.meta}</p>
                </div>
                <p className="text-sm">{idr.format(product.price)}</p>
              </div>
              <button
                type="button"
                onClick={() => add(product.id)}
                aria-label={`Tambah ${product.name} ke tas`}
                className="mt-3 inline-flex h-11 w-full items-center justify-center border border-[#171A16] text-sm transition-colors duration-150 ease-out hover:bg-[#171A16] hover:text-[#F4F1E8] active:scale-[0.99]"
              >
                Tambah
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-[#173D2C] text-[#F4F1E8]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-6 px-5 py-10 md:px-8">
          <div>
            <p className="text-lg font-semibold tracking-[0.32em]">LOOM</p>
            <p className="mt-2 text-xs text-[#F4F1E8]/70">
              Katalog konsep. Harga dan ketersediaan adalah contoh.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <Link
              to="/#work"
              className="text-[#F4F1E8]/80 underline decoration-[#F4F1E8]/30 underline-offset-4 hover:text-[#F4F1E8]"
            >
              Kembali ke portofolio
            </Link>
            <a
              href="https://github.com/Irfandroid/Irfandroid.github.io/blob/main/src/pages/Loom.tsx"
              target="_blank"
              rel="noreferrer"
              className="text-[#F4F1E8]/80 underline decoration-[#F4F1E8]/30 underline-offset-4 hover:text-[#F4F1E8]"
            >
              Source
            </a>
          </div>
        </div>
      </footer>

      {open ? (
        <div className="fixed inset-0 z-50">
          <div
            aria-hidden
            onClick={close}
            className="absolute inset-0 bg-[#171A16]/50 backdrop-blur-[1px]"
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="loom-panel absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#F4F1E8]"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#D9D3C2] px-5">
              <h2 id="cart-title" className="text-lg">
                Tas <span className="text-sm text-[#5E5B50]">({count})</span>
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Tutup tas"
                className="flex h-11 w-11 items-center justify-center border border-[#D9D3C2] hover:border-[#171A16]"
              >
                <X size={16} weight="regular" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <Bag size={24} weight="regular" className="text-[#5E5B50]" />
                <p className="mt-4 text-lg">Tas masih kosong.</p>
                <p className="mt-1 text-sm text-[#5E5B50]">
                  Tambahkan satu lembar untuk melihat isinya.
                </p>
                <button
                  type="button"
                  onClick={goToCollection}
                  className="mt-5 inline-flex h-11 items-center bg-[#173D2C] px-5 text-sm text-[#F4F1E8]"
                >
                  Lihat koleksi
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex gap-4 border-b border-[#D9D3C2] px-5 py-4"
                    >
                      <img
                        src={line.product.image}
                        alt={`Kain songket ${line.product.name}`}
                        className="h-20 w-16 shrink-0 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-sm">{line.product.name}</h3>
                          <span className="text-sm">{idr.format(line.product.price)}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#5E5B50]">{line.product.meta}</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center border border-[#D9D3C2]">
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty - 1)}
                              disabled={line.qty <= 1}
                              aria-label={`Kurangi ${line.product.name}`}
                              className="flex h-11 w-11 items-center justify-center text-lg disabled:opacity-35"
                            >
                              -
                            </button>
                            <span className="w-7 text-center font-mono text-xs">{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty + 1)}
                              aria-label={`Tambah ${line.product.name}`}
                              className="flex h-11 w-11 items-center justify-center text-lg"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            aria-label={`Hapus ${line.product.name}`}
                            className="text-xs text-[#5E5B50] underline underline-offset-4 hover:text-[#171A16]"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#D9D3C2] px-5 py-4">
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt>Subtotal</dt>
                      <dd>{idr.format(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Ongkir</dt>
                      <dd>Gratis</dd>
                    </div>
                    <div className="flex justify-between border-t border-[#D9D3C2] pt-2 text-base">
                      <dt>Total</dt>
                      <dd>{idr.format(subtotal)}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => setCheckoutNote("Katalog konsep. Checkout tidak aktif.")}
                    className="mt-4 h-11 w-full bg-[#173D2C] text-sm text-[#F4F1E8] transition-colors duration-150 ease-out hover:bg-[#0F2A1D]"
                  >
                    Lanjut ke checkout
                  </button>
                  <p role="status" className="mt-2 min-h-4 text-xs text-[#5E5B50]">
                    {checkoutNote}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#5E5B50]">
                    Harga contoh. Tidak ada pembayaran atau pengiriman.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </main>
  );
}
