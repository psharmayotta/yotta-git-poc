const CustomerReviews = () => {
  const reviews = [
    { id: 1, review: "Great products!", author: "Alice" },
    { id: 2, review: "Excellent service.", author: "Bob" },
    { id: 3, review: "Fast delivery!", author: "Charlie" },
  ];

  return (
    <div className="py-10">
      <h2 className="text-2xl mb-5">Customer Reviews</h2>
      <div className="slider">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-4 border">
            <p>{rev.review}</p>
            <p className="font-bold">{rev.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
