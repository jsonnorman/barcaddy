import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const PlaceOrderPage = ({ currentUser }) => {
  const [items, setItems] = useState([]);

  // Radio Button
  const [selectedItemId, setSelectedItemId] = useState(null);

  // Quantity
  const [quantity, setQuantity] = useState(1);

  // Order-level notes
  const [orderNotes, setOrderNotes] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8088/items")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  const handleItemSelection = (itemId) => {
    setSelectedItemId(itemId);
    setQuantity(1); // this will reset quantity when switching items
  };

  const handleOrderSubmit = async (event) => {
    event.preventDefault();

    if (!selectedItemId) {
      alert("Please select one item.");
      return;
    }

    const selectedItem = items.find(
      (item) => (item.item_id || item.id) === Number(selectedItemId)
    );

    if (!selectedItem) {
      alert("Selected item not found.");
      return;
    }

    const total = selectedItem.price * quantity;
    const now = new Date().toISOString();

    const orderPayload = {
      user_id: currentUser.user_id || currentUser.id,
      items: [
        {
          item_id: selectedItem.item_id || selectedItem.id,
          quantity,
          price_at_purchase: selectedItem.price
        }
      ],
      total,
      notes: orderNotes,
      created_at: now,
      updated_at: now
    };

    const response = await fetch("http://localhost:8088/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload)
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Error placing order:", response.status, text);
      alert(
        `Error placing order (status ${response.status}). Check console for details.`
      );
      return;
    }

    await response.json();
    navigate("/orders");
  };

  return (
    <div className="place-order-container">
      <h2>Place Order</h2>

      <form onSubmit={handleOrderSubmit}>
        <div className="items-section">
          <h3>Select One Item</h3>

          {items.map((item) => {
            const itemId = item.item_id || item.id;

            return (
              <div key={itemId} className="order-item-row">
                <label>
                  <input
                    type="radio"
                    name="selectedItem"
                    value={itemId}
                    checked={Number(selectedItemId) === Number(itemId)}
                    onChange={() => handleItemSelection(itemId)}
                  />
                  {item.name} (${item.price})
                </label>
              </div>
            );
          })}
        </div>

        {selectedItemId && (
          <div className="order-item-extra">
            <label>
              Quantity:
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(event) =>
                  setQuantity(Number(event.target.value) || 1)
                }
              />
            </label>
          </div>
        )}

        <div className="notes-section">
          <h3>Order Notes</h3>
          <textarea
            placeholder="Meet me at hole 9..."
            value={orderNotes}
            onChange={(event) => setOrderNotes(event.target.value)}
          />
        </div>

        <button className="btn" type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
};
