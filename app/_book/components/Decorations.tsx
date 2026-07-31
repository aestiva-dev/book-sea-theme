import Image from "next/image";

const spritePath = "/images/sea-animation/";

export function OceanSprite({
  name,
  alt = "",
  className = "",
  priority = false,
}: {
  name: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      className={`ocean-sprite ${className}`}
      src={`${spritePath}${name}.webp`}
      alt={alt}
      width={512}
      height={512}
      sizes="(max-width: 700px) 28vw, 180px"
      priority={priority}
    />
  );
}

export function Bubbles({ className = "" }: { className?: string }) {
  return (
    <div className={`bubble-cluster ${className}`} aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`sea-sparkles ${className}`} aria-hidden="true">
      <i>✦</i>
      <i>·</i>
      <i>✧</i>
      <i>·</i>
      <i>✦</i>
    </div>
  );
}

export function PhotoPlaceholder({
  alt,
  caption,
  src,
  className = "",
}: {
  alt: string;
  caption?: string;
  src?: string;
  className?: string;
}) {
  return (
    <figure className={`photo-placeholder ${className}`}>
      {src ? (
        <div className="photo-placeholder-photo">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 700px) 45vw, 250px"
          />
        </div>
      ) : (
        <div className="photo-placeholder-empty" role="img" aria-label={alt}>
          <span className="photo-shell" aria-hidden="true">
            ◡
          </span>
          <small>RUANG FOTO</small>
          <em>akan diisi nanti</em>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function CoupleMark({ className = "" }: { className?: string }) {
  return (
    <div className={`couple-mark ${className}`} aria-hidden="true">
      <span>A</span>
      <i>×</i>
      <span>A</span>
    </div>
  );
}
