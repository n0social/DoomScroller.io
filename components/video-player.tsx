'use client';

interface VideoPlayerProps {
  videoId: string;
  platform: string;
}

export default function VideoPlayer({ videoId, platform }: VideoPlayerProps) {
  if (platform !== 'YouTube') {
    return <p>Video player for {platform} is not yet implemented.</p>;
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="aspect-video w-full">
      <iframe
        src={embedUrl}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      ></iframe>
    </div>
  );
}
