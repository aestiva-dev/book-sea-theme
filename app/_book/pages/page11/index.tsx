import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite, Sparkles } from "../../components/Decorations";

type Page11Props = {
  onClose: () => void;
};

const Page11 = forwardRef<HTMLDivElement, Page11Props>(function Page11(
  { onClose },
  ref,
) {
  const page = content.page11;

  return (
    <BookPage className="closing-page" pageNumber={10} ref={ref}>
      <div className="closing-page-inner">
        <Sparkles />
        <OceanSprite name="lumba" className="closing-dolphin" alt="" />
        <OceanSprite name="karang6" className="closing-coral" alt="" />
        <Bubbles className="closing-bubbles" />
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
          className="close-book-button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
        >
          {page.button} <span>→</span>
        </button>
      </div>
    </BookPage>
  );
});

export default Page11;
