import Total from "./Total";

const Content = ({ content, totalContent }) => {
  return (
    <>
      {content} <Total totalContent={totalContent} />
    </>
  );
};

export default Content;
