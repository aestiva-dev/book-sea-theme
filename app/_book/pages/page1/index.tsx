import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Flower, Sparkles } from "../../components/Decorations";

type Page1Props = {
  onOpen: () => void;
};

const Page1 = forwardRef<HTMLDivElement, Page1Props>(function Page1(
  { onOpen },
  ref,
) {
  const page = content.page1;

  return (
    <BookPage className="cover-page" hard ref={ref}>
      <div className="cover-border">
        <Sparkles className="cover-sparkles" />
        <span className="cover-kicker">{page.kicker}</span>
        <h1>
          {page.titleStart} <em>{page.titleAccent}</em>
          <br />
          {page.titleLine2}
          <br />
          {page.titleLine3} <strong>{page.titleStrong}</strong>
        </h1>
        <div className="cover-bloom" aria-hidden="true">
          <Flower className="flower-one" />
          <Flower className="flower-two" />
          <div className="stem stem-one" />
          <div className="stem stem-two" />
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
