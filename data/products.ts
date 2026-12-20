import type { CategoryProducts, Products } from "../types/pos";

const BASE_URL = process.env.NEXT_PUBLIC_URL;

export async function getCategories(): Promise<CategoryProducts[]> {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error("Error fetch categories");
  return response.json();
}

export async function getProducts(): Promise<Products[]>{
  const [productResponse, categories] = await Promise.all([
    fetch(
      `${BASE_URL}/products?limit=0&select=id,title,category,price,stock,sku,thumbnail`,
    ),
    getCategories(),
  ]);
  if (!productResponse.ok) throw new Error("Error fetch products");

  const data : {products: Array<Omit<Products, "name"> & {title: string}> } = await productResponse.json();

  const categoryNames = new Map(categories.map((category) => [category.slug, category.name]),);

  return data.products.map((item) => ({
    id: item.id,
    sku: item.sku,
    name: item.title,
    category: categoryNames.get(item.category) ?? item.category,
    price: Math.round(item.price * 16000),
    stock: item.stock,
    thumbnail: item.thumbnail,
  }));
}
