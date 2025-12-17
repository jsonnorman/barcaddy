import { useEffect, useState } from "react";

export const OrdersPage = ({ currentUser }) => {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [users, setUsers] = useState([]);

  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editNotes, setEditNotes] = useState("");
  const [editQuantity, setEditQuantity] = useState(1);

  useEffect(() => {
    fetch("http://localhost:8088/orders")
      .then((response) => response.json())
      .then((data) => setOrders(data));

    fetch("http://localhost:8088/items")
      .then((response) => response.json())
      .then((data) => setItems(data));

    fetch("http://localhost:8088/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  const currentUserId = currentUser.user_id || currentUser.id;

  const visibleOrders =
    currentUser.role === "admin"
      ? orders
      : orders.filter((order) => order.user_id === currentUserId);

  const findUserNameForOrder = (order) => {
    const orderUser = users.find(
      (user) => (user.user_id || user.id) === order.user_id
    );

    if (!orderUser) return "Unknown user";
    return `${orderUser.first_name} ${orderUser.last_name}`;
  };

  const findItemName = (itemId) => {
    const item = items.find(
      (itemRecord) => (itemRecord.item_id || itemRecord.id) === itemId
    );
    return item ? item.name : `Item #${itemId}`;
  };

  const beginEditOrder = (order) => {
    const id = order.id || order.order_id;
    setEditingOrderId(id);

    setEditNotes(order.notes || "");

    const qty = order.items?.[0]?.quantity ?? 1;
    setEditQuantity(qty);
  };

  const cancelEditOrder = () => {
    setEditingOrderId(null);
    setEditNotes("");
    setEditQuantity(1);
  };

  const saveEditedOrder = async (order) => {
    const id = order.id || order.order_id;

    const updatedItems = order.items.map((lineItem, index) =>
      index === 0
        ? { ...lineItem, quantity: editQuantity }
        : lineItem
    );

    const updatedOrderPayload = {
      ...order,
      notes: editNotes,
      items: updatedItems,
      updated_at: new Date().toISOString()
    };

    const response = await fetch(`http://localhost:8088/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedOrderPayload)
    });

    if (!response.ok) {
      alert("Error updating order.");
      return;
    }

    const updatedOrder = await response.json();

    setOrders((previous) =>
      previous.map((existingOrder) =>
        (existingOrder.id || existingOrder.order_id) ===
        (updatedOrder.id || updatedOrder.order_id)
          ? updatedOrder
          : existingOrder
      )
    );

    cancelEditOrder();
  };

  const deleteOrder = async (order) => {
    const id = order.id || order.order_id;

    const response = await fetch(`http://localhost:8088/orders/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      alert("Error deleting order.");
      return;
    }

    setOrders((previous) =>
      previous.filter(
        (existingOrder) =>
          (existingOrder.id || existingOrder.order_id) !== id
      )
    );
  };

  const canEditOrDeleteOrder = (order) => {
    return currentUser.role === "admin" || order.user_id === currentUserId;
  };

  return (
    <div className="orders-container">
      <h2>Orders</h2>

      {visibleOrders.length === 0 && <p>No orders yet.</p>}

      {visibleOrders.map((order) => {
        const id = order.id || order.order_id;
        const isEditing = editingOrderId === id;
        const lineItem = order.items?.[0];

        return (
          <div className="order-card" key={id}>
            <div className="order-header">
              <span>Order #{order.order_id || order.id}</span>
              <span>Placed by: {findUserNameForOrder(order)}</span>
            </div>

            <div className="order-items">
              {lineItem ? (
                <div>
                  <strong>{findItemName(lineItem.item_id)}</strong> —{" "}
                  {lineItem.quantity} × ${lineItem.price_at_purchase}
                </div>
              ) : (
                <div>No item found.</div>
              )}
            </div>

            {isEditing ? (
              <div className="order-edit">
                <label>
                  Quantity:
                  <input
                    type="number"
                    min="1"
                    value={editQuantity}
                    onChange={(e) =>
                      setEditQuantity(Number(e.target.value))
                    }
                  />
                </label>

                <label>
                  Notes:
                  <textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                  />
                </label>

                <div className="order-buttons">
                  <button onClick={() => saveEditedOrder(order)}>
                    Save
                  </button>
                  <button onClick={cancelEditOrder}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="order-footer">
                <p>
                  <strong>Notes:</strong> {order.notes || "None"}
                </p>

                {canEditOrDeleteOrder(order) && (
                  <div className="order-buttons">
                    <button onClick={() => beginEditOrder(order)}>
                      Edit
                    </button>
                    <button onClick={() => deleteOrder(order)}>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
