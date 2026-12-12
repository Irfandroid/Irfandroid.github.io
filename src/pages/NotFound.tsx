import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main id="konten" className="shell flex min-h-[70dvh] flex-col justify-center py-20">
      <p className="meta">404</p>
      <h1 className="mt-3 max-w-[18ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] tracking-[-0.035em]">
        This page does not exist.
      </h1>
      <Link to="/" className="btn btn-secondary mt-8 w-fit">
        <ArrowLeft size={14} weight="regular" />
        Back
      </Link>
    </main>
  );
}
