import products from './data/products';
import Product from './Product';

const Home = () => {
  return (
    <div className="container">
      <h1>Наши товары!</h1>
      <div>
        {products.map(product => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;