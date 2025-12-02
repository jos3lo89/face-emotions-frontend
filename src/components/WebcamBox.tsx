interface Props {
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

const WebcamBox = ({ videoRef }: Props) => {
  return (
    <div className="mt-6 border border-gray-700 rounded-lg overflow-hidden bg-black w-full max-w-2xl aspect-video mx-auto">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default WebcamBox;
