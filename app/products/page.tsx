import Link from "next/link";
import Image from "next/image";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  rating: { rate: number; count: number };
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products?limit=20", {
    next: { revalidate: 3600},
  });
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-indigo-950 mb-3">Products</h1>
      <div className="w-16 h-1 bg-violet-500 rounded mb-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group bg-white border border-indigo-100 rounded-2xl shadow-sm hover:shadow-md hover:border-violet-300 transition-all flex flex-col"
          >
            <div className="relative h-48 p-4 flex items-center justify-center">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="p-4 flex flex-col flex-1 border-t border-indigo-50">
              <p className="text-xs text-violet-500 font-semibold uppercase tracking-wide mb-1">
                {product.category}
              </p>
              <h2 className="text-sm font-bold text-indigo-950 group-hover:text-violet-600 transition-colors line-clamp-2 flex-1">
                {product.title}
              </h2>
              <div className="flex items-center justify-between mt-3">
                <span className="text-violet-600 font-extrabold">
                  ${product.price}
                </span>
                <span className="text-xs text-indigo-300">
                  ⭐ {product.rating.rate}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
