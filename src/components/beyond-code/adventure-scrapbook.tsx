"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { MemoryPhoto } from "@/data/beyond-code";
import { withBasePath } from "@/lib/site-path";

export function AdventureScrapbook({ photos }: { photos: MemoryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((activeIndex + 1) % photos.length);
      if (event.key === "ArrowLeft") setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, photos.length]);

  return (
    <>
      <div className="adventure-book">
        <div className="adventure-page adventure-page-left">
          <p className="paper-label">MOUNTAIN NOTES</p>
          {photos.slice(0, 3).map((photo, index) => (
            <ScrapPhoto photo={photo} index={index} key={photo.id} onOpen={() => photo.src && setActiveIndex(index)} />
          ))}
          <span className="mountain-doodle" aria-hidden="true">⌁ △ △ ⌁</span>
        </div>
        <div className="adventure-page adventure-page-right">
          {photos.slice(3).map((photo, index) => (
            <ScrapPhoto photo={photo} index={index + 3} key={photo.id} onOpen={() => photo.src && setActiveIndex(index + 3)} />
          ))}
          <p className="hand-note">More memories to add...</p>
        </div>
      </div>

      {activePhoto?.src && (
        <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Enlarged outdoor photograph" onMouseDown={(event) => event.target === event.currentTarget && setActiveIndex(null)}>
          <button type="button" onClick={() => setActiveIndex(null)} aria-label="Close enlarged photograph">×</button>
          <figure>
            <Image src={withBasePath(activePhoto.src)} alt={activePhoto.alt} width={1400} height={1000} sizes="90vw" />
            {activePhoto.caption && <figcaption>{activePhoto.caption}</figcaption>}
          </figure>
        </div>
      )}
    </>
  );
}

function ScrapPhoto({ photo, index, onOpen }: { photo: MemoryPhoto; index: number; onOpen: () => void }) {
  const style = { "--photo-rotation": `${photo.rotation ?? 0}deg` } as React.CSSProperties;
  const content = (
    <>
      <div className="scrap-photo-image">
        {photo.src ? <Image src={withBasePath(photo.src)} alt={photo.alt} fill sizes="(max-width: 760px) 72vw, 34vw" /> : <span>PHOTO {String(index + 1).padStart(2, "0")}</span>}
      </div>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </>
  );

  return photo.src ? (
    <button type="button" className={`scrap-photo scrap-photo-${photo.size ?? "medium"} scrap-photo-${index + 1}`} style={style} onClick={onOpen} aria-label={`Enlarge ${photo.alt}`}>{content}</button>
  ) : (
    <figure className={`scrap-photo scrap-photo-${photo.size ?? "medium"} scrap-photo-${index + 1}`} style={style}>{content}</figure>
  );
}
