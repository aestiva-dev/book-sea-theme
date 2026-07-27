import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";

const Page2 = forwardRef<HTMLDivElement>(function Page2(_, ref) {
  const page = content.page2;

  return (
    <BookPage className="inside-cover" pageNumber={1} ref={ref}>
      <div className="inside-note">
        <span className="wax-seal">
          {page.sealTop}
          <br />
          {page.sealBottom}
        </span>
        <p>{page.message}</p>
        <div className="drawn-line" />
        <span className="tiny-script">{page.smallNote}</span>
      </div>
      <div className="pressed-leaf leaf-one" aria-hidden="true" />
      <div className="pressed-leaf leaf-two" aria-hidden="true" />
    </BookPage>
  );
});

export default Page2;
