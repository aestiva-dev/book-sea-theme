import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import {
  Bubbles,
  CoupleMark,
  OceanSprite,
  Sparkles,
} from "../../components/Decorations";

type Page1Props = { onOpen: () => void };

const Page1 = forwardRef<HTMLDivElement, Page1Props>(function Page1(
  { onOpen },
  ref,
) {
  const page = content.page1;

  return (
    <BookPage className="cover-page" hard ref={ref}>
      <div className="cover-border">
        <Sparkles className="cover-sparkles" />
        <Bubbles className="cover-bubbles" />
        <OceanSprite
          name="turtle"
          className="cover-turtle"
          alt=""
          priority
        />
        <OceanSprite name="nemo" className="cover-nemo" alt="" priority />
        <span className="cover-kicker">{page.kicker}</span>
        <CoupleMark />
        <h1>
          {page.titleStart} <em>{page.titleAccent}</em>
          <br />
          {page.titleLine2}
          <br />
          {page.titleLine3} <strong>{page.titleStrong}</strong>
        </h1>
        <div className="cover-wave" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <button className="open-book" type="button" onClick={onOpen}>
          {page.button} <span>→</span>
        </button>
        <span className="cover-date">{page.date}</span>
      </div>
    </BookPage>
  );
});

export default Page1;
