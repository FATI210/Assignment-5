import Product from "./Product.jsx";

export default function ProductList() {
  // Static (hard-coded) product data as required
  const products = [
    { id: 1, title: "Laptop", price: 1200 },
    { id: 2, title: "Phone", price: 800 },
    { id: 3, title: "Tablet", price: 600 },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 10 }}>Products</h2>

      {/* Render list using map() */}
      {products.map((p) => (
        <Product key={p.id} title={p.title} price={p.price} />
      ))}
    </div>
  );
}
