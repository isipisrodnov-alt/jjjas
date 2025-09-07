import { useCart } from './CartContext';

const Product = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12 }}>
      <h3>{product.name}</h3>
      <p>{product.price} ₽</p>
      {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: 150 }} />}
      <div>
        <button onClick={() => addToCart(product)}>В корзину</button>
      </div>
    </div>
  );
};

export default Product;