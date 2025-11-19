const TrendingProducts = () => {
  const products = [
    { id: 1, name: 'Smartphone X', price: '$499', img: '/smartphone.jpg' },
    { id: 2, name: 'Laptop Y', price: '$899', img: '/laptop.jpg' },
    { id: 3, name: 'Camera Z', price: '$599', img: '/camera.jpg' },
  ];

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-2xl mb-5">Trending Products</h2>
      <div className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border p-4">
            <img src={product.img} alt={product.name} className="w-full h-40 object-cover" />
            <h3 className="text-lg">{product.name}</h3>
            <p className="text-xl">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingProducts;
