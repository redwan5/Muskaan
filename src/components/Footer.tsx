import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black dark:bg-neutral-950 text-amber-500 dark:text-amber-400 w-full mt-20 border-t border-neutral-900 flat">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col items-center space-y-8">
        <h2 className="text-xl font-headline-xl tracking-[0.3em] text-amber-500 mb-4">MUSKAAN</h2>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 w-full">
          <Link className="font-body-md text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-500 transition-colors duration-300 transition-opacity hover:opacity-80" href="#">Instagram</Link>
          <Link className="font-body-md text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-500 transition-colors duration-300 transition-opacity hover:opacity-80" href="#">Facebook</Link>
          <Link className="font-body-md text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-500 transition-colors duration-300 transition-opacity hover:opacity-80" href="#">WhatsApp</Link>
          <Link className="font-body-md text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-500 transition-colors duration-300 transition-opacity hover:opacity-80" href="#">Shipping</Link>
          <Link className="font-body-md text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-500 transition-colors duration-300 transition-opacity hover:opacity-80" href="#">Contact</Link>
        </div>
        <p className="font-body-md text-xs tracking-widest uppercase text-neutral-500 mt-8">© 2007-2024 Muskaan Luxury. All rights reserved.</p>
      </div>
    </footer>
  );
}
