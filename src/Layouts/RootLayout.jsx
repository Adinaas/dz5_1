import { NavLink, Outlet } from "react-router-dom";


export default function RootLayout() {

    return (
        <div>
            <header>
                <nav>
                    <NavLink to="/">Главная</NavLink>
                    <NavLink to="/about">О нас</NavLink>
                    <NavLink to="/products">Каталог</NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>Мой сайт</footer>
        </div>
    )
}