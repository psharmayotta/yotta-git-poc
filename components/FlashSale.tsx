import { useEffect, useState } from 'react';

const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState(3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const hrs = Math.floor(minutes / 60);
    return `${hrs}:${minutes % 60}:${seconds % 60}`;
  };

  return (
    <div className="bg-red-500 text-white p-5 text-center">
      <h2 className="text-xl">Flash Sale!</h2>
      <p className="text-lg">Hurry! Ends in: {formatTime(timeLeft)}</p>
    </div>
  );
};

export default FlashSale;
