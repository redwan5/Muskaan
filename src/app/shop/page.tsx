import ProductCard from "@/components/ProductCard";

export default function Shop() {
  const shopProducts = [
    {
      title: "Midnight Onyx Abaya",
      price: "BDT 12,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBj5RNtkImi_1Y5j1sK-ZaIlrksjCH1vB2G2ZQ9nEKVykbBgDGdkSGAYy7L6lJTr13GpxjU6BfzTO42x70ZmZw9FsBq6Yd8QRCqCR6KozrkWaVlAcr5t0MGYL9BraAeiQfTRxKkGaX54hXGqbB5iRWmMEkpkanh2Q9FyTRWZ-vKlNQK978ZRwAvQ8yS0OCpSA9H9_IVaSrnvG4H1jEU4zgLBIZBQFwQnPQqiOfBjX5vO41qVvujiPBuvUH2NR1Po0Vv_68Nx5AjEQ"
    },
    {
      title: "Velvet Noir Burkha",
      price: "BDT 14,200",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaT1u40NOwWgfkUJHsTLdsAzhlWT43yuXgvqiB74iC0wkrvVv6m6Z7hzZ4ytzImsKN5puOPsMZaRlGmpyTaVavs4gagxN-zgOtYjnT_7Wyc8aNuGp6xfWDGINIyUqQSIwpUzKek1EmwX09K3JMIfUEVfkrxD9pfe3GMsqtpRCtnTzjFPQdiu3ldTrH_nSWiQ-oHWu-e6_TWxDm7bSlOYKO0xVGi9l2qQMwmmsK9CN0ldG1s05TQZq_IMgDVWZhVZOnEksO1vWSQg"
    },
    {
      title: "Dusk Silk Hijab",
      price: "BDT 3,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdoEb_ucxJVZkceVGZ8pXQo3T6joIojMrMHabFK31c8Gb2UBXZu6ph6-yH2YbthoJEJUXXGQ5Mf4g0QrQOCzOLJhGbKNXBaKWTcqVkYHZaMCk19A6kfYyC0l0a7ZHu0lQnyMObggJohdRKsu5HHnAliX97u1RDnswf4uyxdrzyFAOguBQnsdth9ESHKi7oiz0D6snaTCMyxqM5EHZdT5VOXvFBoCCRgcmplzKUKDp21_dN3bh9n-rztIiyTtzd-gLiFVHbkoq7Ow"
    },
    {
      title: "Charcoal Grace Abaya",
      price: "BDT 11,800",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUmjD5D3j7ic56Pkd95XzrvmLxy7RqOpiDkUtJxjyoNIn5Vbcl_uIISbh7wtZLAt5YLaxDnYcJqwFbD6t2RReCS3EVYZpcHcplzahtXNC1u9-cDc2J_vo0PRDWlFvXi-CXcpXRjClfTqylWZkxjgGVKs8FQDZGTqdC3YRfG04EuIgsrXZitrwzamjidJCSZIf9evPtHCRcoAca--u8KuXywAMQjXqtGwQqcT8sBWiXIpFf2QNEwIxIIMb7wAVbtGi7q1rHSuHERg"
    }
  ];

  return (
    <main className="flex-grow flex flex-col pt-stack-lg">
      <section className="max-w-7xl mx-auto w-full px-8 md:px-16 mb-stack-lg flex flex-col items-center">
        <h2 className="font-headline-xl text-on-surface mb-stack-md text-center">Curated Collection</h2>
        <nav className="flex w-full overflow-x-auto no-scrollbar justify-start md:justify-center gap-gutter pb-4">
          <button className="shrink-0 px-6 py-3 rounded-full border border-primary bg-surface-container-high text-primary font-label-sm uppercase tracking-widest transition-colors duration-300">All</button>
          <button className="shrink-0 px-6 py-3 rounded-full border border-outline-variant bg-transparent text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-300 font-label-sm uppercase tracking-widest">Abaya</button>
          <button className="shrink-0 px-6 py-3 rounded-full border border-outline-variant bg-transparent text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-300 font-label-sm uppercase tracking-widest">Burkha</button>
          <button className="shrink-0 px-6 py-3 rounded-full border border-outline-variant bg-transparent text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-300 font-label-sm uppercase tracking-widest">Hijab</button>
        </nav>
      </section>
      
      <section className="max-w-7xl mx-auto w-full px-8 md:px-16 pb-margin-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter gap-y-stack-lg">
          {shopProducts.map((p, index) => (
            <ProductCard key={index} variant="shop" title={p.title} price={p.price} imageUrl={p.imageUrl} imageAlt={p.title} />
          ))}
        </div>
      </section>
    </main>
  );
}
