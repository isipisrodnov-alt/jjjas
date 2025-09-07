import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';
import { CartProvider } from './CartContext';
import Menu from './Menu';
import Home from './Home';
import About from './About';
import Login from './Login';
import Cart from './Cart';
import GlobalStyles from './GlobalStyles';
import './App.css';


const App = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <GlobalStyles/>
        <Router>
          <Menu/>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;