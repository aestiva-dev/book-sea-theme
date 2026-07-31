import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import {
  Bubbles,
  OceanSprite,
  PhotoPlaceholder,
} from "../../components/Decorations";

const Page4 = forwardRef<HTMLDivElement>(function Page4(_, ref) {
  const page = content.page4;

  return (
    <BookPage className="photo-page" pageNumber={3} ref={ref}>
      <span className="tape tape-one" aria-hidden="true" />
      <PhotoPlaceholder
        className="hero-polaroid"
        alt={page.imageAlt}
        src={page.image}
        caption={page.caption}
      />
      <OceanSprite name="squid" className="photo-squid" alt="" />
      <OceanSprite name="karang4" className="photo-coral" alt="" />
      <Bubbles className="photo-bubbles" />
      <p className="photo-side-note">
        {page.sideNoteLine1}
        <br />
        {page.sideNoteLine2}
      </p>
    </BookPage>
  );
});

export default Page4;
