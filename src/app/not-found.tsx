import Link from "next/link";
import { SHELL } from "@/lib/cx";

export default function NotFound() {
  return (
    <section className="border-b border-line">
      <div className={`${SHELL} px-4 py-24 sm:px-6`}>
        <p className="font-mono text-[13px] text-warn">HTTP/1.1 404 NOT_FOUND</p>
        <h1 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-[-0.04em]">No route matches this path.</h1>
        <Link href="/" className="btn mt-10">
          &lt;- RETURN TO INDEX
        </Link>
      </div>
    </section>
  );
}
