import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { products } from "@/data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailsPage({
  params,
}: Props) {

  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="min-h-screen bg-black text-white">

        <Navbar />

        <div className="flex min-h-screen items-center justify-center">

          <h1 className="text-5xl font-bold">
            Product Not Found
          </h1>

        </div>

        <Footer />

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2">

        <div className="overflow-hidden rounded-[40px] border border-white/10">

          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />

        </div>

        <div className="flex flex-col justify-center">

          <p className="text-green-400">
            Premium Dairy Product
          </p>

          <h1 className="mt-4 text-6xl font-bold tracking-tight">
            {product.name}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Fresh organic dairy product sourced directly
            from trusted farms with premium quality assurance.
          </p>

          <h2 className="mt-10 text-5xl font-bold text-green-400">
            ₹{product.price}
          </h2>

          <div className="mt-10 flex gap-4">

            <button className="rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-green-400">
              Add To Cart
            </button>

            <button className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:bg-white/10">
              Buy Now
            </button>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}