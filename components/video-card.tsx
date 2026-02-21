import Image from 'next/image';
import { Youtube } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  platform: string;
}

interface VideoCardProps {
  video: Video;
  onVideoSelect: (video: Video) => void;
}

export default function VideoCard({ video, onVideoSelect }: VideoCardProps) {
  return (
    <div className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 group cursor-pointer" onClick={() => onVideoSelect(video)}>
      <div className="relative w-full aspect-video">
        <Image src={video.thumbnail} alt={video.title} layout="fill" objectFit="cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-0 transition-all" />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-sm leading-snug truncate group-hover:text-white transition-colors">{video.title}</h3>
        <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-neutral-400 truncate">{video.channelTitle}</p>
            {video.platform === 'YouTube' && <Youtube className="w-5 h-5 text-red-600" />}
        </div>
      </div>
    </div>
  );
}
