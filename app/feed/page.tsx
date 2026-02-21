'use client';

import Header from '@/components/header';
import VideoCard from '@/components/video-card';
import VideoModal from '@/components/video-modal';
import { useEffect, useState, useRef, useCallback } from 'react';
import { Loader2 } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  platform: string;
}

export default function FeedPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const observer = useRef<IntersectionObserver>();
  const lastVideoElementRef = useCallback((node: HTMLDivElement) => {
    if (loading || isLoadingMore) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && nextPageToken) {
        loadMoreVideos();
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, isLoadingMore, nextPageToken]);

  const loadMoreVideos = async () => {
    if (!nextPageToken || isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const response = await fetch(`/api/feed/youtube?pageToken=${nextPageToken}`);
      const data = await response.json();
      setVideos(prev => [...prev, ...data.videos]);
      setNextPageToken(data.nextPageToken || null);
    } catch (err) {
      console.error('Failed to load more videos', err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await fetch('/api/feed/youtube');
        if (!response.ok) {
          const errorData = await response.json();
          if (errorData.needsReconnection) {
            window.location.href = '/';
          }
          throw new Error(errorData.error || 'Failed to fetch feed');
        }
        const data = await response.json();
        setVideos(data.videos || []);
        setNextPageToken(data.nextPageToken || null);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 tracking-tighter">Your Feed</h1>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-16 w-16 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center text-red-500">
            <p>Error: {error}</p>
            <p>You might need to reconnect your account.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {videos.map((video, index) => {
                if (videos.length === index + 1) {
                  return <div ref={lastVideoElementRef} key={`${video.platform}-${video.id}`}><VideoCard video={video} onVideoSelect={setSelectedVideo} /></div>;
                } else {
                  return <VideoCard key={`${video.platform}-${video.id}`} video={video} onVideoSelect={setSelectedVideo} />;
                }
              })}
            </div>
            {isLoadingMore && (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            )}
          </>
        )}
      </main>
      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div>
  );
}
