import Link from 'next/link';

export default function Navigation() {
  return (
    <header className="bg-black/90 dark:bg-black/95 backdrop-blur-md full-width top-0 sticky z-50 border-b border-neutral-800 dark:border-neutral-900 shadow-[0_10px_30px_-15px_rgba(201,169,110,0.1)]">
      <div className="flex justify-between items-center w-full px-8 md:px-16 py-6">
        <button className="flex items-center gap-4 cursor-pointer active:scale-95 transition-transform text-amber-500 dark:text-amber-400 focus:outline-none">
          <span className="material-symbols-outlined hover:text-amber-300 transition-all duration-500 ease-out">menu</span>
        </button>
        <div className="flex items-center justify-center flex-1">
          <Link href="/">
            <h1 className="font-headline-xl text-2xl font-light tracking-[0.4em] text-amber-500 dark:text-amber-400 hover:text-amber-300 transition-colors uppercase">MUSKAAN</h1>
          </Link>
        </div>
        <button className="flex items-center gap-4 cursor-pointer active:scale-95 transition-transform text-amber-500 dark:text-amber-400 focus:outline-none">
          <span className="material-symbols-outlined hover:text-amber-300 transition-all duration-500 ease-out">shopping_bag</span>
        </button>
      </div>
      {/* Desktop Nav Links */}
      <nav className="hidden md:flex justify-center items-center gap-8 py-4 border-t border-neutral-800 dark:border-neutral-900">
        <Link className="font-label-sm text-label-sm text-neutral-400 hover:text-white uppercase hover:text-amber-300 transition-all duration-500 ease-out" href="/">Home</Link>
        <Link className="font-label-sm text-label-sm text-neutral-400 hover:text-white uppercase hover:text-amber-300 transition-all duration-500 ease-out" href="/shop">Curated Collection</Link>
        <Link className="font-label-sm text-label-sm text-neutral-400 hover:text-white uppercase hover:text-amber-300 transition-all duration-500 ease-out" href="/shop">Our Story</Link>
      </nav>
    </header>
  );
}
