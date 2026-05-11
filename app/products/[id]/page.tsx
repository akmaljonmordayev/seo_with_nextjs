import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
};

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    next: { revalidate: 3600 },
  });
  
  if (!res.ok) return null;
  return res.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<import('next').Metadata> {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    return {
      title: 'Product not found – My Modern Online Store',
    }
  }

  return {
    title: `${product.title} – My Modern Online Store`,
    description: product.description.slice(0, 155),
    keywords: [product.category, product.title, 'buy', 'online store'],
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 155),
      images: [{ url: product.image, alt: product.title }],
    },
  }
}

export default async function ProductSinglePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-indigo-400 hover:text-violet-600 transition-colors text-sm mb-8"
      >
        ← Back to Products
      </Link>

      <div className="bg-white border border-indigo-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="relative w-full md:w-72 h-72 bg-indigo-50 flex-shrink-0">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-8"
            />
          </div>

          <div className="p-8 flex flex-col flex-1">
            <span className="text-xs text-violet-500 font-semibold uppercase tracking-wide mb-2">
              {product.category}
            </span>
            <h1 className="text-2xl font-extrabold text-indigo-950 mb-4 leading-snug">
              {product.title}
            </h1>
            <p className="text-indigo-400 text-sm leading-relaxed flex-1">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-indigo-300">
              <span>⭐ {product.rating.rate}</span>
              <span>·</span>
              <span>{product.rating.count} reviews</span>
            </div>

            <div className="flex items-center justify-between mt-6 pt-6 border-t border-indigo-50">
              <span className="text-3xl font-extrabold text-violet-600">
                ${product.price}
              </span>
              <button className="bg-violet-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors shadow">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
