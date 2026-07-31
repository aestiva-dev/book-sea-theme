import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import {
  Bubbles,
  OceanSprite,
  PhotoPlaceholder,
} from "../../components/Decorations";

const Page10 = forwardRef<HTMLDivElement>(function Page10(_, ref) {
  const page = content.page10;

  return (
    <BookPage className="final-photo-page" pageNumber={9} ref={ref}>
      <PhotoPlaceholder
        className="final-image"
        alt={page.imageAlt}
        src={page.image}
      />
      <div className="final-scrim" aria-hidden="true" />
      <OceanSprite name="turtle" className="final-turtle" alt="" />
      <OceanSprite name="karang7" className="final-coral" alt="" />
      <Bubbles className="final-bubbles" />
      <div className="final-overlay">
        <span>{page.eyebrow}</span>
        <h2>
          {page.titleLine1}
          <br />
          {page.titleLine2}
        </h2>
        <p>{page.caption}</p>
      </div>
      <span className="final-heart" aria-hidden="true">♡</span>
    </BookPage>
  );
});

export default Page10;
