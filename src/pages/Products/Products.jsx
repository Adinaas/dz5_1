import { Link, useLoaderData, useSearchParams } from "react-router-dom";
import { getProducts, getCategories } from "../../data";

export const productsLoader = async ({ request }) => {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? "";
  const category = url.searchParams.get("category") ?? "";

  try {
    const [products, categories] = await Promise.all([
      getProducts({ q, category }),
      getCategories(),
    ]);
    return { products, categories, q, category };
  } catch (err) {
    const status = err.response?.status ?? 500;
    const message = err.response?.data?.message || "Не удалось загрузить каталог";
    throw new Response(message, { status });
  }
};

export default function Products() {
  const { products, categories, q, category } = useLoaderData();
  const [, setSearchParams] = useSearchParams();

  const handleSearch = (e) => {
    const value = e.target.value;
    const next = new URLSearchParams();
    if (value) next.set("q", value);
    setSearchParams(next, { replace: true });
  };

  const handleCategory = (e) => {
    const value = e.target.value;
    const next = new URLSearchParams();
    if (value) next.set("category", value);
    setSearchParams(next, { replace: true });
  };

  return (
    <div>
      <h1>Товары</h1>

      <input
        type="text"
        placeholder="Поиск товаров..."
        value={q}
        onChange={handleSearch}
      />

      <select value={category} onChange={handleCategory}>
        <option value="">Все категории</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>

      {products.length === 0 && <p>Ничего не найдено</p>}

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.title}</Link> — {p.price}$
          </li>
        ))}
      </ul>
    </div>
  );
}