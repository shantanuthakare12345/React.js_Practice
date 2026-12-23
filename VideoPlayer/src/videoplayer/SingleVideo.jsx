import React, { use, useRef, useState } from "react";

const SingleVideo = ({ path }) => {
  let [play, setPlay] = useState(true);
  let videoRef = useRef();

  let handlePlay = () => {
    setPlay(!play);
    if (play) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };
  return <video src={path} ref={videoRef} onClick={handlePlay}></video>;
};

export default SingleVideo;