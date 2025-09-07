import { NavLink } from 'react-router-dom';
import { useTheme } from './ThemeContext';

const Menu = () => {
  const { toggleTheme } = useTheme();

  return (
    <nav>
      <NavLink to="/home" end className={({ isActive }) => (isActive ? 'active' : '')}>Главная</NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>О нас</NavLink>
      <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>Войти</NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>Корзина</NavLink>
      <button onClick={toggleTheme}>Сменить тему</button>
    </nav>
  );
};

export default Menu;