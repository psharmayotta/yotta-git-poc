const MegaMenu = () => {
  return (
    <nav className="relative">
      <div className="group inline-block">
        <button className="text-white">Categories</button>
        <div className="absolute hidden group-hover:block bg-white shadow-lg">
          <ul className="p-4">
            <li><a href="#">Smartphones</a></li>
            <li><a href="#">Laptops</a></li>
            <li><a href="#">Cameras</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default MegaMenu;
