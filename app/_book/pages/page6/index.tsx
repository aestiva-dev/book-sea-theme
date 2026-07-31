"use client";

import { forwardRef, useState, type CSSProperties, type MouseEvent } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite, Sparkles } from "../../components/Decorations";

const particles = Array.from({ length: 24 }, (_, index) => ({
  angle: (360 / 24) * index,
  distance: 70 + (index % 5) * 15,
  delay: (index % 4) * 0.035,
  scale: 0.65 + (index % 4) * 0.16,
  symbol: index % 3 === 0 ? "♡" : "○",
}));

const Page6 = forwardRef<HTMLDivElement>(function Page6(_, ref) {
  const page = content.page6;
  const [burst, setBurst] = useState(0);

  const releaseLove = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setBurst((value) => value + 1);
  };

  return (
    <BookPage className="interactive-love-page" pageNumber={5} ref={ref}>
      <Sparkles className="interactive-sparkles" />
      <OceanSprite name="nemo" className="interactive-nemo" alt="" />
      <Bubbles className="interactive-bubbles" />
      <p className="eyebrow">{page.eyebrow}</p>
      <h2>
        {page.titleLine1} <span>{page.titleAccent}</span>
      </h2>
      <p className="interactive-message">{page.message}</p>

      <div className="love-playground">
        {burst > 0 && (
          <div className="love-burst" key={burst} aria-hidden="true">
            {particles.map((particle, index) => (
              <i
                className="love-particle"
                key={`${burst}-${index}`}
                style={
                  {
                    "--angle": `${particle.angle}deg`,
                    "--negative-angle": `${-particle.angle}deg`,
                    "--distance": `${particle.distance}px`,
                    "--delay": `${particle.delay}s`,
                    "--particle-scale": particle.scale,
                  } as CSSProperties
                }
              >
                {particle.symbol}
              </i>
            ))}
          </div>
        )}
        <span className="love-ring ring-one" aria-hidden="true" />
        <span className="love-ring ring-two" aria-hidden="true" />
        <button
          type="button"
          className="love-button"
          onClick={releaseLove}
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
          onDragStart={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          aria-label={page.buttonLabel}
        >
          <span>●</span>
        </button>
      </div>

      <p className="love-hint">{page.hint}</p>
      <p className="love-counter" aria-live="polite">
        {burst > 0
          ? `${page.counterPrefix} ${burst} ${page.counterSuffix}`
          : "○"}
      </p>
    </BookPage>
  );
});

export default Page6;
