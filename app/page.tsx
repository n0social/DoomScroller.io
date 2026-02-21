import Header from '@/components/header';
import SocialConnect from '@/components/social-connect';

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center px-4">
        <SocialConnect />
      </main>
    </div>
  );
}
