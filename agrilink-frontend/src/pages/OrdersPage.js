import { useEffect, useState } from "react";
import api from "../services/api";

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user"));

        if (!token || !user) {
          console.log("Not logged in");
          return;
        }

        let endpoint = "";

        if (user.role === "buyer") {
          endpoint = "/orders/buyer";
        } else if (user.role === "farmer") {
          endpoint = "/orders/farmer";
        }

        const res = await api.get(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data);

      } catch (error) {
        console.log("ERROR:", error.response?.data || error.message);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 50 }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={{ marginBottom: 20 }}>
            <p><strong>Product:</strong> {order.product?.title}</p>
            <p><strong>Quantity:</strong> {order.quantity}</p>

            {order.status && (
              <p><strong>Status:</strong> {order.status}</p>
            )}

            {order.buyer && (
              <p><strong>Buyer:</strong> {order.buyer.name}</p>
            )}

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default OrdersPage;