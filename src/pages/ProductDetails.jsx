import { useLoaderData, useNavigate } from "react-router-dom";
import { getProductById } from "../data";

export const productLoader = async ({ params }) => {
  try {
    return await getProductById(params.id);
  } catch (err) {
    const status = err.response?.status ?? 500;
    const message =
      status === 404
        ? "Такой товар не найден"
        : err.response?.data?.message || "Не удалось загрузить товар";
    throw new Response(message, { status });
  }
};

export default function ProductDetails() {
  const product = useLoaderData();
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Назад</button>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} width={240} />
      <p>{product.description}</p>
      <p><strong>Цена:</strong> {product.price} $</p>
      <p><strong>Категория:</strong> {product.category}</p>
      <p><strong>Рейтинг:</strong> {product.rating}</p>
    </div>
  );
}