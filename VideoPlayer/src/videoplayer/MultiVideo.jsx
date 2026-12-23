import video1 from '../assets/Aaya Sher - Lyrical _ The Paradise _ Nani _ Anirudh Ravichander _ Srikanth Odela.mp4';
import video2 from '../assets/Boom Shaka (Official Music Video) _ KR$NA _  Dhanda Nyoliwala.mp4';
import video3 from '../assets/DILRUBA DILNASHEEN - Dilfek - Rito Riba _ Siddhant Kaushal _ Arjun & Zahabiya _ Anshul Garg.mp4';
import video4 from '../assets/VAARI JAAVAN (Full Video)_ Dhurandhar The Revenge_ Ranveer Singh_ Shashwat Sachdev,Jyoti N,Jasmine S.mp4';
import DisplayVideo from '../Components/DisplayVideo';

const MultiVideo = ({ updatePath }) => {
  let videoData = [
    {
      id: 1,
      path: video1,
    },
    {
      id: 2,
      path: video2,
    },
    {
      id: 3,
      path: video3,
    },
    {
      id: 4,
      path: video4,
    },
  ];
  return (
    <div>
      {videoData.map((value, index) => {
        return (
          <DisplayVideo
            path={value.path}
            index={index}
            updatePath={updatePath}
          />
        );
      })}
    </div>
  );
};

export default MultiVideo;