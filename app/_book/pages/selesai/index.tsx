import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite, Sparkles } from "../../components/Decorations";

type SelesaiProps = { onRestart: () => void };

const Selesai = forwardRef<HTMLDivElement, SelesaiProps>(function Selesai(
  { onRestart },
  ref,
) {
  const page = content.selesai;

  return (
    <BookPage className="back-cover" hard ref={ref}>
      <div className="back-cover-inner">
        <Sparkles />
        <OceanSprite name="lumba" className="end-dolphin" alt="" />
        <OceanSprite name="karang6" className="end-coral" alt="" />
        <Bubbles className="end-bubbles" />
        <span className="end-kicker">{page.eyebrow}</span>
        <h2>
          {page.titleLine1}
          <br />
          {page.titleLine2}
        </h2>
        <p>
          {page.messageLine1}
          <br />
          {page.messageLine2}
        </p>
        <button
          type="button"
          className="restart-button"
          onClick={(event) => {
            event.stopPropagation();
            onRestart();
          }}
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
        >
          {page.button} <span>↻</span>
        </button>
      </div>
    </BookPage>
  );
});

export default Selesai;
