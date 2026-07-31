import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import {
  Bubbles,
  OceanSprite,
  PhotoPlaceholder,
} from "../../components/Decorations";

const photoClasses = ["mini-one", "mini-two", "mini-three", "mini-four"];

const Page7 = forwardRef<HTMLDivElement>(function Page7(_, ref) {
  const page = content.page7;

  return (
    <BookPage className="collage-page" pageNumber={6} ref={ref}>
      <h2>
        {page.titleLine1}
        <br />
        <span>{page.titleLine2}</span>
      </h2>
      {page.photos.map((photo, index) => (
        <PhotoPlaceholder
          key={photo.alt}
          alt={photo.alt}
          src={photo.image}
          caption={photo.caption}
          className={photoClasses[index]}
        />
      ))}
      <OceanSprite name="kudalaut" className="collage-seahorse" alt="" />
      <Bubbles className="collage-bubbles" />
      <span className="collage-caption">
        {page.smallNoteLine1}
        <br />
        {page.smallNoteLine2}
      </span>
    </BookPage>
  );
});

export default Page7;
