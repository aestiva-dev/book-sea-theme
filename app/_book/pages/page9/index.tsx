import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite, Sparkles } from "../../components/Decorations";

const Page9 = forwardRef<HTMLDivElement>(function Page9(_, ref) {
  const page = content.page9;

  return (
    <BookPage className="night-page" pageNumber={8} ref={ref}>
      <div className="night-sky">
        <Sparkles />
        <div className="surface-moon" aria-hidden="true" />
        <span className="light-current" aria-hidden="true" />
        <OceanSprite name="shark 2" className="wish-shark" alt="" />
        <Bubbles className="wish-bubbles" />
        <p className="eyebrow">{page.eyebrow}</p>
        <h2>
          {page.titleLine1}
          <br />
          {page.titleLine2Start} <em>{page.titleAccent}</em>
          <br />
          {page.titleLine3}
        </h2>
        <p className="night-note">
          {page.noteLine1}
          <br />
          {page.noteLine2}
        </p>
        <span className="constellation constellation-one">·—✦—·</span>
        <span className="constellation constellation-two">✧—·</span>
      </div>
    </BookPage>
  );
});

export default Page9;
