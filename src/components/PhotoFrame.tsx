import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { cx } from "@/lib/cx";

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
  const present = hasPhoto();
  return (
    <figure
      className={cx(
        "viewfinder group/photo relative w-full overflow-hidden border border-line-strong bg-surface",
        className,
      )}
    >
      <span className="vf-b" aria-hidden="true" />
      {present ? (
        <Image
          src={profile.photoPath}
          alt={profile.photoAlt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-[50%_25%] grayscale contrast-125 transition-[filter] duration-[180ms] ease-out group-hover/photo:grayscale-0 group-hover/photo:contrast-100"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="font-mono text-[11px] tracking-[0.08em] text-slate">NO_SIGNAL</span>
          <span className="font-mono text-[10.5px] text-dim">add public{profile.photoPath}</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 z-[1] flex justify-between bg-gradient-to-t from-obsidian/90 to-transparent px-4 pb-3 pt-10 font-mono text-[10px] tracking-[0.08em] text-slate">
        <span className="pl-5">K.PATIL</span>
        <span className="pr-5">FRAME_01 // B&amp;W</span>
      </figcaption>
    </figure>
  );
}
