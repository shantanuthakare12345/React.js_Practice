import SingleVideo from "./SingleVideo";
import MultiVideo from "./MultiVideo";
import { useState } from "react";

const Videoplayer = () => {
  let [singlePath, setSinglePath] = useState(null);

  let updatePath = (path) => setSinglePath(path);
  console.log(singlePath);
  return (
    <section>
      <article>
        <SingleVideo path={singlePath} />
      </article>
      <article>
        <MultiVideo updatePath={updatePath} />
      </article>
    </section>
  );
};

export default Videoplayer;