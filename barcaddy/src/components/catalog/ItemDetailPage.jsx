import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ItemDetailPage = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8088/items/${itemId}`)
      .then((response) => response.json())
      .then((data) => setItem(data));
  }, [itemId]);

  if (!item) return <p>Loading item...</p>;

  return (
    <div className="item-detail-container">
      <img
        className="catalog-image"
        src={item.image_url}
        alt={item.name} />
      <h2>{item.name}</h2>
      <p className="price">${item.price}</p>
      <p className="category">{item.category}</p>
      <p>{item.description}</p>

      <Link className="btn" to="/catalog">
        Back to Catalog
      </Link>
    </div>
  );
};
