import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";
import { Bubbles, OceanSprite, Sparkles } from "../../components/Decorations";

const Page3 = forwardRef<HTMLDivElement>(function Page3(_, ref) {
  const page = content.page3;

  return (
    <BookPage className="hello-page" pageNumber={2} ref={ref}>
      <Sparkles className="hello-sparkles" />
      <p className="eyebrow">{page.eyebrow}</p>
      <h2>
        {page.greeting} <span>{page.name}</span>
      </h2>
      <p className="lead-copy">{page.message}</p>
      <div className="postcard">
        <span>{page.postcardTop}</span>
        <strong>{page.postcardMain}</strong>
        <small>{page.postcardBottom}</small>
      </div>
      <OceanSprite name="lumba" className="hello-dolphin" alt="" />
      <Bubbles className="hello-bubbles" />
    </BookPage>
  );
});

export default Page3;
