import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const CatalogPage = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8088/items")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div className="catalog-container">
      <h2>Cart Inventory</h2>

      <div className="catalog-grid">
        {items.map((item) => {
          const itemId = item.item_id || item.id;

          return (
       <div className="catalog-card" key={itemId}>
 <img
  className="catalog-image"
  src={item.image_url}
  alt={item.name}
/>
  <h3>{item.name}</h3>
  <p>${item.price}</p>
  <p>{item.category}</p>
  <Link className="btn" to={`/catalog/${itemId}`}>View Details</Link>
</div>
          );
        })}
      </div>
    </div>
  );
};
