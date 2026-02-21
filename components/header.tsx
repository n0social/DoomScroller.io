'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './ui/button';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="p-4 border-b border-neutral-800 sticky top-0 bg-black/80 backdrop-blur-sm z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-bold tracking-tighter">Doomscroller.io</h1>
        </Link>
        {pathname === '/feed' ? (
            <Link href="/">
                <Button variant="premium">Manage Connections</Button>
            </Link>
        ) : (
            <Link href="/feed">
                <Button variant="premium">Go to Feed</Button>
            </Link>
        )}
      </div>
    </header>
  );
}
