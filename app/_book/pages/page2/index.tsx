import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite } from "../../components/Decorations";

const Page2 = forwardRef<HTMLDivElement>(function Page2(_, ref) {
  const page = content.page2;

  return (
    <BookPage className="inside-cover" pageNumber={1} ref={ref}>
      <div className="inside-note">
        <span className="wax-seal">
          {page.sealTop}
          <i>×</i>
          {page.sealBottom}
        </span>
        <p>{page.message}</p>
        <div className="drawn-line" />
        <span className="tiny-script">{page.smallNote}</span>
      </div>
      <OceanSprite name="kudalaut" className="inside-seahorse" alt="" />
      <OceanSprite name="rumputlaut" className="inside-grass" alt="" />
      <Bubbles className="inside-bubbles" />
    </BookPage>
  );
});

export default Page2;
