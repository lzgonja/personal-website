"use client";

import Image from "next/image";
import { useRef } from "react";

import type { MemoryPhoto } from "@/data/beyond-code";
import { withBasePath } from "@/lib/site-path";

interface PhotoAlbumProps {
  photos: MemoryPhoto[];
  title: string;
}

export function PhotoAlbum({ photos, title }: PhotoAlbumProps) {
  const reelRef = useRef<HTMLDivElement>(null);
  const displayPhotos = photos.length > 0 ? photos : [{ id: `${title}-placeholder`, alt: `${title} photographs to come`, caption: "Photographs and captions to come" }];

  const move = (direction: number) => {
    reelRef.current?.scrollBy({ left: direction * reelRef.current.clientWidth * 0.82, behavior: "smooth" });
  };

  return (
    <div className="memory-album">
      <div className="memory-album-bar">
        <span>{photos.length > 0 ? `${photos.length} MEMORIES` : "PHOTO ALBUM"}</span>
        <div>
          <button type="button" onClick={() => move(-1)} aria-label={`Show previous ${title} photograph`}>←</button>
          <button type="button" onClick={() => move(1)} aria-label={`Show next ${title} photograph`}>→</button>
        </div>
      </div>
      <div className="memory-album-reel" ref={reelRef} tabIndex={0} role="region" aria-label={`${title} photo album`}>
        {displayPhotos.map((photo) => (
          <figure className="memory-album-item" key={photo.id}>
            <div className="memory-album-image">
              {photo.src && photo.mediaType === "video" ? (
                <video controls playsInline preload="metadata" aria-label={photo.alt}>
                  <source src={withBasePath(photo.src)} type="video/mp4" />
                  Your browser does not support embedded videos.
                </video>
              ) : photo.src ? (
                <Image
                  src={withBasePath(photo.src)}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 760px) 82vw, 58vw"
                  className={[
                    photo.position ? `photo-position-${photo.position}` : "",
                    photo.fit === "contain" ? "photo-fit-contain" : "",
                  ].filter(Boolean).join(" ") || undefined}
                />
              ) : (
                <span>PERSONAL PHOTO TO ADD</span>
              )}
            </div>
            {photo.caption && (
              <figcaption>{photo.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
      <p className="album-instruction">Drag, swipe, or use the arrow controls</p>
    </div>
  );
}
