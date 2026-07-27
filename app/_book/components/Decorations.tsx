import Image from "next/image";

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`sparkles ${className}`} aria-hidden="true">
      <i>✦</i>
      <i>✧</i>
      <i>✦</i>
      <i>·</i>
      <i>✧</i>
    </div>
  );
}

export function Flower({ className = "" }: { className?: string }) {
  return (
    <div className={`flower ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
      <b />
    </div>
  );
}

export function RibbonHeart() {
  return (
    <div className="heart-object" aria-hidden="true">
      <span />
    </div>
  );
}

export function MiniPhoto({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`mini-photo ${className}`}>
      <div className="mini-photo-image">
        <Image src={src} alt={alt} fill sizes="220px" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
