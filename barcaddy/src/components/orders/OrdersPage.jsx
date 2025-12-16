import { useEffect, useState } from "react";

export const OrdersPage = ({ currentUser }) => {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [users, setUsers] = useState([]);

  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editNotes, setEditNotes] = useState("");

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
    setEditingOrderId(order.id || order.order_id);
    setEditNotes(order.notes || "");
  };

  const cancelEditOrder = () => {
    setEditingOrderId(null);
    setEditNotes("");
  };

  const saveEditedOrder = async (order) => {
    const id = order.id || order.order_id;

    const response = await fetch(`http://localhost:8088/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        notes: editNotes,
        updated_at: new Date().toISOString()
      })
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
        (existingOrder) => (existingOrder.id || existingOrder.order_id) !== id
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

        return (
          <div className="order-card" key={id}>
            <div className="order-header">
              <span>Order #{order.order_id || order.id}</span>
              <span>Placed by: {findUserNameForOrder(order)}</span>
            </div>

            <div className="order-items">
              {order.items?.map((lineItem, index) => (
                <div key={index}>
                  <strong>{findItemName(lineItem.item_id)}</strong> —{" "}
                  {lineItem.quantity} × ${lineItem.price_at_purchase}
                  {lineItem.item_notes ? (
                    <div className="item-notes">
                      Item Notes: {lineItem.item_notes}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {isEditing ? (
              <div className="order-edit">
                <label>
                  Notes:
                  <textarea
                    value={editNotes}
                    onChange={(event) => setEditNotes(event.target.value)}
                  />
                </label>

                <div className="order-buttons">
                  <button onClick={() => saveEditedOrder(order)}>Save</button>
                  <button onClick={cancelEditOrder}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="order-footer">
                <p>
                  <strong>Notes:</strong> {order.notes || "None"}
                </p>

                {canEditOrDeleteOrder(order) ? (
                  <div className="order-buttons">
                    <button onClick={() => beginEditOrder(order)}>Edit</button>
                    <button onClick={() => deleteOrder(order)}>Delete</button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
