import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite } from "../../components/Decorations";

const Page5 = forwardRef<HTMLDivElement>(function Page5(_, ref) {
  const page = content.page5;

  return (
    <BookPage className="reasons-page" pageNumber={4} ref={ref}>
      <p className="eyebrow">{page.eyebrow}</p>
      <h2>
        {page.titleLine1}
        <br />
        {page.titleLine2}
      </h2>
      <div className="reason-list">
        {page.reasons.map((reason, index) => (
          <article key={reason}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{reason}</p>
          </article>
        ))}
      </div>
      <OceanSprite name="buntal" className="reason-puffer" alt="" />
      <OceanSprite name="karang2" className="reason-coral" alt="" />
      <Bubbles className="reason-bubbles" />
      <span className="scribble">{page.smallNote}</span>
    </BookPage>
  );
});

export default Page5;
