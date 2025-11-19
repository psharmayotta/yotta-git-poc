import Link from 'next/link';
import MegaMenu from './MegaMenu';

const Header = () => {
  return (
    <header className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white text-2xl">ElectroShop</Link>
        <MegaMenu />
      </div>
    </header>
  );
};

export default Header;
