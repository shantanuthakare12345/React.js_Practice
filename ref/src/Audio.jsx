
import { useRef, useState } from "react";
import { IoPlay } from "react-icons/io5";
import { IoIosPause } from "react-icons/io";
import { SiMusicbrainz } from "react-icons/si";

const Audio = () => {
  let audioRef = useRef(null);
  let [play, setPlay] = useState(true);
  let [songPath, setSongPath] = useState(null);

  let playSong = () => {
    audioRef.current.play();
    setPlay(true);
  };

  let pauseSong = () => {
    audioRef.current.pause();
    setPlay(false);
  };

  // let handleSongPlay = () => {
  //   setPlay(!play);
  //   if (play) {
  //     playSong();
  //   } else {
  //     pauseSong();
  //   }
  // };

  console.log(songPath);

  let handlesong = (path) => {
    audioRef.current.src = path
    setSongPath(path);
    if (path === songPath) {
        pauseSong();
        setSongPath(null);
      } else {
        playSong();
      };
  };

  return (
    <div>
      <img
        src="/images.jpg"
        alt=""
        height={"200px"}
        width={"200px"}
        onClick={() =>
          handlesong("/I Met Her Again(KoshalWorld.Com).mp3")
        }
      />
      <br />

      <h3>
        {"I Met Her Again(KoshalWorld.Com).mp3"} <SiMusicbrainz />
      </h3>

      <audio ref={audioRef}></audio>

      {/* <button onClick={handleSongPlay}>{play ? (<><IoPlay /> Play</>) : (<><IoIosPause /> Pause</>)}</button> */}

      <img
        src="/song 2.jpeg"
        alt=""
        height={"200px"}
        width={"200px"}
        onClick={() =>
          handlesong("/Dhurandhar Song Baloch - Sagar Kadam X VDJ LOVE.m4a")
        }
      />
      <br />

      <h3>
        {"Dhurandhar Song Baloch - Sagar Kadam X VDJ LOVE.m4a"} <SiMusicbrainz />
      </h3>

      {/* <button onClick={handleSongPlay}>{play ? (<><IoPlay /> Play</>) : (<><IoIosPause /> Pause</>)}</button> */}
    </div>
  );
};

export default Audio;
