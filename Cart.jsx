import { useCart } from './CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, totalPrice, clearCart } = useCart();

  return (
    <div className="container">
      <h1>Корзина с покупками</h1>
      {cartItems.length === 0 ? (
        <p>Не густо.</p>
      ) : (
        <>
          <div>
            {cartItems.map(item => (
              <div key={item.id} style={{ borderBottom: '1px solid #e71a1aff', padding: 8 }}>
                <h3>{item.name}</h3>
                <p>{item.price} ₽ × {item.qty || 1}</p>
                <button onClick={() => removeFromCart(item.id)}>Удалить</button>
              </div>
            ))}
          </div>
          <h2>Итого: {totalPrice} ₽</h2>
          <button onClick={clearCart}>Очистить корзину</button>
        </>
      )}
    </div>
  );
};

export default Cart;