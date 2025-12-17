import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const CatalogPage = () => {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:8088/items")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  // filter needs to know what is visible whats not
const visibleItems =
  selectedCategory === "All"
    ? items
    : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="catalog-container">
      <h2>Cart Inventory</h2>

<label>
  Filter by category:
  <select
    value={selectedCategory}
    onChange={(event) => setSelectedCategory(event.target.value)}
  >
    <option value="All">All</option>
    <option value="Drink">Drink</option>
    <option value="Snack">Snack</option>
    <option value="Cigar">Cigar</option>
    <option value="Cocktail">Cocktail</option>
  </select>
</label>
      <div className="catalog-grid">
        {visibleItems.map((item) => {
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
