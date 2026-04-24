function Product({ name, price }) {
  return <li>{name} - ₹{price}</li>;
}

function ProductList() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 }
  ];

  return (
    <ul>
      {products.map(p => (
        <Product key={p.id} name={p.name} price={p.price} />
      ))}
    </ul>
  );
}
export default ProductList;