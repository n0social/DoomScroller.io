'use client';

import { Instagram, Twitter, Youtube, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

interface ConnectionStatus {
  youtube?: { isConnected: boolean; name?: string };
}

const socialPlatforms = [
  {
    name: 'Instagram',
    icon: <Instagram className="w-8 h-8" />,
    api: '/api/auth/instagram',
  },
  {
    name: 'YouTube',
    icon: <Youtube className="w-8 h-8" />,
    api: '/api/auth/youtube',
  },
  {
    name: 'X',
    icon: <Twitter className="w-8 h-8" />,
    api: '/api/auth/x',
  },
  {
    name: 'TikTok',
    icon: <div className="w-8 h-8 font-bold text-2xl">T</div>, // Placeholder
    api: '/api/auth/tiktok',
  },
];

export default function SocialConnect() {
  const [loading, setLoading] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>({});

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/auth/status');
        const data = await response.json();
        setStatus(data);
      } catch (error) {
        console.error('Error fetching connection status:', error);
      }
    };
    fetchStatus();
  }, []);

  const handleConnect = async (platformName: string, apiUrl: string) => {
    if (platformName !== 'YouTube') {
      alert('Connection for this platform is not yet implemented.');
      return;
    }

    setLoading(platformName);
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('Failed to get authentication URL');
      }
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('Authentication URL not found in response');
      }
    } catch (error) {
      console.error(`Error connecting to ${platformName}:`, error);
      alert(`Failed to connect to ${platformName}. Please try again.`);
      setLoading(null);
    }
  };

  const handleDisconnect = async (platformName: string) => {
    if (platformName !== 'YouTube') return;
    setLoading(platformName);
    try {
      await fetch('/api/auth/youtube/disconnect', { method: 'POST' });
      setStatus((prev) => ({ ...prev, youtube: { isConnected: false } }));
    } catch (error) {
      console.error('Error disconnecting:', error);
    }
    setLoading(null);
  };

  const isYouTubeConnected = status.youtube?.isConnected;

  return (
    <div className="w-full max-w-4xl mx-auto py-12">
      <h2 className="text-4xl font-bold text-center mb-8 tracking-tighter">Connect Your Accounts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {socialPlatforms.map((platform) => {
          const isConnected = platform.name === 'YouTube' && isYouTubeConnected;
          const userName = platform.name === 'YouTube' ? status.youtube?.name : undefined;

          return (
            <Card key={platform.name} className="bg-neutral-900 border-neutral-800 flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">{platform.name}</CardTitle>
                {platform.icon}
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                {isConnected && userName && (
                  <CardDescription className="text-xs truncate mb-2">Connected as {userName}</CardDescription>
                )}
                {isConnected ? (
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full mt-auto"
                    onClick={() => handleDisconnect(platform.name)}
                    disabled={loading === platform.name}
                  >
                    {loading === platform.name ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Disconnect
                  </Button>
                ) : (
                  <Button
                    variant="premium"
                    size="sm"
                    className="w-full mt-auto"
                    onClick={() => handleConnect(platform.name, platform.api)}
                    disabled={loading === platform.name}
                  >
                    {loading === platform.name ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Connect
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
