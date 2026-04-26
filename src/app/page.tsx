import ProductCard from "@/components/ProductCard";
import Link from 'next/link';

export default function Home() {
  const featuredProducts = [
    {
      title: "Midnight Noir Abaya",
      price: "BDT 8,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAN5TcTSp3KZd9KtSQDkCkI0mGdlNwTuerMK9pR38KS-agxRtcINnlSk1UEJrRfK6fjDULNyZxuocSTxgbxvvHuFLT3GN6ayqWa6xbKpUdu8veGhJLv9sFYZOF7NcfOmV3ZbSjPwfkdko9E2rGf7GBi8IvRQ2oOJEV1TVaBbQsb9TxL6HxYJqZQOfue3vX2FDNXFCF_e362dL9Ds_ezUERQrxza2cQk3gBiHXcJEZDmdWaIPoZSIhqMl4lk9Z_-DnCCa0DGKgnDA",
    },
    {
      title: "Sand Dune Flow",
      price: "BDT 6,200",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw7SNH5xpzYMqp3Lvp5ZqEqTv_ucj-NtRSW2Gq3aueYjZ2SbjZSLfb4EfaPqflme1_uZFRu94r-6_lNU1R2-ExY5Sy7ymU-UMl9Djs8i7d6-IfZO_DpnFLKJr9uPGVJNyyL4uHarNLbuCyQyl08oJptgFNZgALgVKY_HJz1quAolCB3Sylo_spyo1AkwmqUmApm0hw0RQLAIcAFadu4GCc9ZBGnt844rZi2oiU3tMTKW0SaQ4_XNuPy9K895oQHQhPipF-qRSizw",
    },
    {
      title: "Emerald Radiance",
      price: "BDT 12,000",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMefzpx6IdN-dTrvfYHH1Jr2VfAsLS0uGHf2Leplm8_23lJccCX0Q-ukjLq75m-3pEaYhAXEUPxpGgDDegSmNGzS_q20NqJkVtja8fhk334WtWiJDFFyiseSSLeeLyU7BGTBCzvoqSDLWk-qGXFtcZ1F3a4a8p-DqfA5qrFtSlUdCjS6rtZ_7hxFrOF4M0vBG2gbm4UO6sYzwp9dBwiiVUVp-vYTqLR-dGa6qk6yp0_WlIcKAAe6CnFMmk5oiwhTD8iaxDh5p3tQ",
    },
    {
      title: "Champagne Silk Hijab",
      price: "BDT 2,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoPkt-KK-Ks8ckgq7fKcj6zSRbFvHTQtIIZKTUzICBjAXUTwdIUfQhswfXU16wlamIepQuAbe3qyI9lh_dbWKQ13dlW_elDQ2ZI-o9eu4jHnakbLhhGmeX2xx200M27ryO7gpAf_nJVEcrTKkmMaFE5YbPtgIVqhDTDZVqrNIlkisNncP9n6ldTr1CwYHcY5GmJDFRa_x2XCVQkLqkO7jELvuCyxYBOvlQd2-QsVZ1Kr40y3AhvjFzKcPDWz8aXdbrXx6Y8gxohA",
    }
  ];

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative h-[707px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Elegant model wearing a luxurious black abaya" className="w-full h-full object-cover object-top opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIUjy0GB2OFy130IpAn-feFdOL8FWLuW5UwrH47HnjxZYfRWj5KwzkoNW1wJvvzUVgcEpLDhO9p5t2yx3m8Kev4osJRTtG7Lgq1kq1-PlaB5k916dvoTfJjBwsyn9sTJMxX9NVLhneB0XrJPOXjCT8Tkk0CFC-P1F7XQizVNvcqWd-A7fcXUY9zic0nqirKUIL1dLCPuzOLHhH5gZ1t5jBjVU400oh2NHK9WmZ_9u6OxKx3_t92yNIjR0vcCI6Hhbr8qL-Lexf1w"/>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center px-4 max-w-4xl mx-auto space-y-stack-md">
          <h2 className="font-headline-xl text-on-background">Elegant Modest Wear</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl">Premium Burkha &amp; Abaya Collection</p>
          <Link href="/shop" className="mt-stack-md bg-primary-container text-on-primary-container font-label-sm uppercase px-12 py-4 rounded-DEFAULT tracking-widest hover:bg-primary-fixed transition-colors shadow-[inset_0_0_10px_rgba(255,255,255,0.2)]">Shop Now</Link>
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-margin-page px-8 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-stack-lg">
          <h3 className="font-headline-md text-primary mb-2">Collections</h3>
          <div className="w-12 h-px bg-primary mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter auto-rows-[300px]">
          <div className="relative rounded-lg overflow-hidden md:col-span-2 group">
            <img alt="Woman in an elegant everyday abaya" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkbyP-izAnzUWxwrMjykuq6vb2j87NzgvNBgcfK2VV03R30K_L9fehJW1GKF1A4vfcblMgyaWKLstqg9Y2tCJyLP_rntwDmk0zZYDPTnQErIdJEnm9aXHNbbzm1B_grIpPyg4pHoxrAgJpaXX1fb55DG9vuZeyAferbCJYBXivb6onLHLWhaThJXjrPfjzQldnmleCEm76-9Jd4r_48HEBeejZrAhgMz_sI8bbsURji2qgqd27aC5BA2QGuRMuYnbCP_XEFPrv9Q"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h4 className="font-headline-md text-on-background mb-2">Everyday Abaya</h4>
              <Link className="font-label-sm text-primary uppercase flex items-center gap-2 hover:text-primary-fixed" href="/shop">Explore <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden group">
            <img alt="Detail shot of a premium burkha" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQw9Z2yeZrUrsflm6eADlUhAeKL_O8-w9g4O7TNKTvXU3DLtL0EksdUx1f8GWn5ucbCO3jKD8yuf5AyKVTFkp9kCrmUch9WuCe4CENFEIarwXtv7BQGORUczSlAjpvftRWJ7CctxzUVOFSxRm5-TbarTGRQgTGx_351gBmPoW2am-oMjsW23qACzWT2TXYvJBfA8WHO2J1bTdEIB3Y7Uo_QxWu2q5TSzXWQOZ2ObC6sacFqtiCtNsY1sA5_krO54aes0kdmLCQbA"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h4 className="font-headline-md text-on-background mb-2">Burkha</h4>
              <Link className="font-label-sm text-primary uppercase flex items-center gap-2 hover:text-primary-fixed" href="/shop">Explore <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden group">
            <img alt="Close up of luxurious silk hijab" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1I7Jd5z_idQQBcngEt-wq6UWjdUkk-23CKtYMGcCzhGB7cTz05kCek2tT2yQ3snV0ouYvH1tg93mDheG6Lo6Gs8eHMcGHrWygmHRHsADADgnMHBWM7-QXs7oDXPYdU9xoo9dTHMmf4nlq7EBt23Q2OjmSSE1NoFSw42GqncxaqJfmPIUpbKRZmcBNifbMHRQY8Shiw1SKa22bsry8WwpuhOG6sQHX4teRwkbJpNSjYgerScohVK9AE3AWwA8atXJSwmSmdkBIFw"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h4 className="font-headline-md text-on-background mb-2">Hijab</h4>
              <Link className="font-label-sm text-primary uppercase flex items-center gap-2 hover:text-primary-fixed" href="/shop">Explore <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden md:col-span-2 group">
            <img alt="Stunning evening party abaya" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzYoU0RiV5Ae43Z6ALswpmgHOGNuGsrIwKisCNLX3qgbMc5pNSKIVjeU0pDfC8q--igUPJP3kJlPSnv7HootKICI5a8pGbJgf2y9JoCM4HEmpslI97pWhnj0vInWu5jpyAPcau5LD4QOsIaBXVZVH0CbuA31eGss_2tnbfZmutxE9kOl0H0iXJXGsQtwR3IPkFu_e-qkfSzxEpf7h7gmXYZ5zL5Ow6Un5OHi0gE_1nKgagwsv50nxlmg6tGIrEWKwuyO8c5FYDUQ"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h4 className="font-headline-md text-on-background mb-2">Party Abaya</h4>
              <Link className="font-label-sm text-primary uppercase flex items-center gap-2 hover:text-primary-fixed" href="/shop">Explore <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-margin-page bg-surface-container-low px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-stack-lg border-b border-surface-variant pb-4">
            <h3 className="font-headline-md text-primary">Featured Selection</h3>
            <Link className="font-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors" href="/shop">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {featuredProducts.map((p, index) => (
              <ProductCard key={index} variant="featured" title={p.title} price={p.price} imageUrl={p.imageUrl} imageAlt={p.title} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Story */}
      <section className="py-margin-page px-8 md:px-16 max-w-4xl mx-auto text-center space-y-stack-md">
        <span className="material-symbols-outlined text-primary text-4xl mb-4">auto_awesome</span>
        <h3 className="font-headline-xl text-on-background">Graceful Opulence</h3>
        <p className="font-body-lg text-on-surface-variant leading-relaxed">
          Muskaan was born from the desire to merge traditional modesty with uncompromising luxury. Every garment is a testament to meticulous craftsmanship, designed for the modern woman who commands presence through quiet elegance. We believe in the power of the void—where minimal design meets premium textiles to let your true essence shine.
        </p>
        <div className="pt-4">
          <Link className="font-label-sm text-primary uppercase border-b border-primary pb-1 hover:text-primary-fixed transition-colors" href="#">Discover Our Story</Link>
        </div>
      </section>
    </main>
  );
}
