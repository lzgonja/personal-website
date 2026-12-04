import Image from "next/image";

import type { MemoryPhoto } from "@/data/beyond-code";
import { withBasePath } from "@/lib/site-path";

export function AdventureScrapbook({ photos }: { photos: MemoryPhoto[] }) {
  const pageBreak = Math.ceil(photos.length / 2);

  return (
    <div className="adventure-book">
      <div className="adventure-page adventure-page-left">
        {photos.slice(0, pageBreak).map((photo, index) => (
          <ScrapPhoto photo={photo} index={index} key={photo.id} />
        ))}
      </div>
      <div className="adventure-page adventure-page-right">
        {photos.slice(pageBreak).map((photo, index) => (
          <ScrapPhoto photo={photo} index={index + pageBreak} key={photo.id} />
        ))}
      </div>
    </div>
  );
}

function ScrapPhoto({ photo, index }: { photo: MemoryPhoto; index: number }) {
  const style = { "--photo-rotation": `${photo.rotation ?? 0}deg` } as React.CSSProperties;

  return (
    <figure className={`scrap-photo scrap-photo-${photo.orientation ?? "landscape"} scrap-photo-${index + 1}`} style={style}>
      <div className="scrap-photo-image">
        {photo.src ? <Image src={withBasePath(photo.src)} alt={photo.alt} fill sizes="(max-width: 760px) 72vw, 34vw" /> : <span>PHOTO {String(index + 1).padStart(2, "0")}</span>}
      </div>
    </figure>
  );
}
