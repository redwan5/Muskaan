interface ProductCardProps {
  title: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
  variant?: 'featured' | 'shop';
}

export default function ProductCard({ title, price, imageUrl, imageAlt, variant = 'shop' }: ProductCardProps) {
  if (variant === 'featured') {
    return (
      <div className="group flex flex-col bg-surface rounded-lg overflow-hidden shadow-[0_10px_30px_-15px_rgba(201,169,110,0.05)] border border-surface-variant">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface-container">
          <img alt={imageAlt} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 opacity-90" src={imageUrl}/>
        </div>
        <div className="p-6 flex flex-col flex-grow text-center">
          <h4 className="font-body-md text-on-background mb-1">{title}</h4>
          <p className="font-label-sm text-primary mb-4">{price}</p>
          <button className="mt-auto w-full py-3 border border-primary text-primary font-label-sm uppercase rounded-DEFAULT hover:bg-primary/10 transition-colors">Order Now</button>
        </div>
      </div>
    );
  }

  return (
    <article className="group flex flex-col gap-stack-sm w-full">
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-xl bg-surface-container-low shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]">
        <img alt={imageAlt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal" src={imageUrl}/>
        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.8)] pointer-events-none"></div>
      </div>
      <div className="flex flex-col items-center text-center mt-4">
        <h3 className="font-body-lg text-on-surface mb-2">{title}</h3>
        <p className="font-label-sm text-primary tracking-[0.15em] mb-6">{price}</p>
        <button className="w-full py-4 rounded-lg bg-primary-container text-on-primary-container font-label-sm uppercase tracking-widest hover:bg-primary transition-colors duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.1)]">Order Now</button>
      </div>
    </article>
  );
}
