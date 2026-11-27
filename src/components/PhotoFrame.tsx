import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/portfolio";
import { cx } from "@/lib/cx";
import { PhotoLens } from "./PhotoLens";

/** Checked at build time so a missing photo renders a clean placeholder instead of a 404 image. */
function hasPhoto() {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", profile.photoPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

type Props = {
  className?: string;
  /** Set when the frame is above the fold so the image is preloaded. */
  priority?: boolean;
  sizes?: string;
};

export function PhotoFrame({ className, priority = false, sizes = "100vw" }: Props) {
  if (hasPhoto()) {
    return <PhotoLens src={profile.photoPath} alt={profile.photoAlt} sizes={sizes} priority={priority} className={className} />;
  }

  // No photo yet: static frame with the same geometry, no lens.
  return (
    <figure className={cx("viewfinder relative w-full overflow-hidden border border-line-strong bg-surface", className)}>
      <span className="vf-b" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
        <span className="font-mono text-[11px] tracking-[0.08em] text-slate">NO_SIGNAL</span>
        <span className="font-mono text-[10.5px] text-dim">add public{profile.photoPath}</span>
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 z-[1] flex justify-between px-4 pb-3 pt-10 font-mono text-[10px] tracking-[0.08em] text-slate">
        <span className="pl-5">K.PATIL</span>
        <span className="pr-5">FRAME_01 // B&amp;W</span>
      </figcaption>
    </figure>
  );
}
