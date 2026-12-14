import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";

export default function NotFound() {
  const error = useRouteError();

  if (!error) {
    return (
      <div>
        <h1>404</h1>
        <p>Страница не найдена</p>
        <Link to="/">На главную</Link>
      </div>
    );
  }

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>{error.status}</h1>
        <p>{error.data || error.statusText}</p>
        <Link to="/products">← В каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Ошибка</h1>
      <p>{error.message || "Что-то пошло не так"}</p>
      <Link to="/">На главную</Link>
    </div>
  );
}