import { useRef } from "react";

const DisplayVideo = ({ path, index, updatePath }) => {
  let videoRef = useRef([]);
  let handlePlay = () => {
    videoRef.current[index].play();
  };
  let handlePause = () => {
    videoRef.current[index].pause();
  };
  return (
    <video
      ref={(element) => {
        videoRef.current[index] = element;
      }}
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={() => updatePath(path)}
      src={path}
      muted
    ></video>
  );
};

export default DisplayVideo;