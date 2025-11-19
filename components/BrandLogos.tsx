const BrandLogos = () => {
  const brands = [
    '/brand1.png',
    '/brand2.png',
    '/brand3.png',
  ];

  return (
    <div className="flex justify-around py-10">
      {brands.map((brand, index) => (
        <img key={index} src={brand} alt={`Brand ${index+1}`} className="h-20" />
      ))}
    </div>
  );
};

export default BrandLogos;
