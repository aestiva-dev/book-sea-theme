import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Flower, MiniPhoto } from "../../components/Decorations";

const photoClasses = ["mini-one", "mini-two", "mini-three"];

const Page6 = forwardRef<HTMLDivElement>(function Page6(_, ref) {
  const page = content.page6;

  return (
    <BookPage className="collage-page" pageNumber={5} ref={ref}>
      <h2>
        {page.titleLine1}
        <br />
        <span>{page.titleLine2}</span>
      </h2>
      {page.photos.map((photo, index) => (
        <MiniPhoto
          key={photo.image}
          src={photo.image}
          alt={photo.alt}
          caption={photo.caption}
          className={photoClasses[index]}
        />
      ))}
      <div className="paper-flower" aria-hidden="true">
        <Flower />
      </div>
      <span className="collage-caption">
        {page.smallNoteLine1}
        <br />
        {page.smallNoteLine2}
      </span>
    </BookPage>
  );
});

export default Page6;
