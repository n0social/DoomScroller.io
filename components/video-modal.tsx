'use client';

import { X } from 'lucide-react';
import VideoPlayer from './video-player';

interface Video {
  id: string;
  title: string;
  platform: string;
  channelTitle: string;
}

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  if (!video) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-neutral-900 rounded-lg max-w-4xl w-full overflow-hidden border border-neutral-800" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 flex justify-between items-center border-b border-neutral-800">
          <div>
            <h2 className="text-lg font-bold">{video.title}</h2>
            <p className="text-sm text-neutral-400">{video.channelTitle}</p>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-4">
          <VideoPlayer videoId={video.id} platform={video.platform} />
        </div>
      </div>
    </div>
  );
}
