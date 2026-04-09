import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Orders() {

  const [orders,setOrders]=useState([]);
  const [selectedOrder,setSelectedOrder]=useState(null);
  const [orderItems,setOrderItems]=useState([]);

  useEffect(()=>{
    fetchOrders();
  },[]);

  const fetchOrders=async()=>{
    const res=await axios.get(
      "http://localhost:5000/api/orders/admin/all"
    );
    setOrders(res.data.orders);
  };

  /* VIEW ORDER DETAILS */

  const viewOrder=async(id)=>{
    const res=await axios.get(
      `http://localhost:5000/api/orders/${id}`
    );
    setSelectedOrder(res.data.order);
    setOrderItems(res.data.items);
  };

  /* UPDATE ORDER STATUS */

  const updateStatus=async(status)=>{
    if(!status) return;

    await axios.put(
      `http://localhost:5000/api/orders/admin/status/${selectedOrder.id}`,
      { status }
    );

    fetchOrders();
    setSelectedOrder(null);
  };

  /* STATUS COLORS */

  const getOrderStatusColor = (status) => {
    switch(status){
      case "Pending": return "#ff9800";
      case "Placed": return "#2196f3";
      case "Out for Delivery": return "#9c27b0";
      case "Delivered": return "#4caf50";
      case "Cancelled": return "#e53935";
      default: return "#333";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch(status){
      case "Paid": return "#4caf50";
      case "Pending": return "#ff9800";
      default: return "#333";
    }
  };

  return(

    <div>

      <h1 style={{
        color:"#1f7a4c",
        marginBottom:"20px"
      }}>
        Orders
      </h1>

      <table style={tableStyle}>

        <thead>
          <tr style={{background:"#f6fbf7"}}>
            <th style={th}>ID</th>
            <th style={th}>Customer</th>
            <th style={th}>Amount</th>
            <th style={th}>Payment</th>
            <th style={th}>Payment Status</th> {/* NEW */}
            <th style={th}>Order Status</th>
            <th style={th}>Date</th>
            <th style={th}>Action</th>
          </tr>
        </thead>

        <tbody>

          {orders.map(order=>(

            <motion.tr
              key={order.id}
              whileHover={{background:"#f9fdfb"}}
            >

              <td style={td}>{order.id}</td>

              <td style={td}>{order.customer}</td>

              <td style={td}>₹{order.final_amount}</td>

              <td style={td}>{order.payment_method || "COD"}</td>

              {/* 🔥 PAYMENT STATUS */}
              <td style={{
                ...td,
                fontWeight:"bold",
                color:getPaymentStatusColor(order.payment_status)
              }}>
                {order.payment_status || "Pending"}
              </td>

              {/* 🔥 ORDER STATUS */}
              <td style={{
                ...td,
                fontWeight:"bold",
                color:getOrderStatusColor(order.order_status)
              }}>
                {order.order_status}
              </td>

              <td style={td}>
                {new Date(order.created_at).toLocaleDateString()}
              </td>

              <td style={td}>
                <button
                  style={viewBtn}
                  onClick={()=>viewOrder(order.id)}
                >
                  View
                </button>
              </td>

            </motion.tr>

          ))}

        </tbody>

      </table>

      {/* MODAL */}

      {selectedOrder &&(

        <div style={modalOverlay}>

          <div style={modalBox}>

            <h2>Order #{selectedOrder.id}</h2>

            <p>
              <b>Payment:</b>{" "}
              <span style={{
                fontWeight:"bold",
                color:getPaymentStatusColor(selectedOrder.payment_status)
              }}>
                {selectedOrder.payment_status}
              </span>
            </p>

            <p>
              <b>Status:</b>{" "}
              <span style={{
                fontWeight:"bold",
                color:getOrderStatusColor(selectedOrder.order_status)
              }}>
                {selectedOrder.order_status}
              </span>
            </p>

            <table style={tableStyle}>

              <thead>
                <tr>
                  <th style={th}>Product</th>
                  <th style={th}>Quantity</th>
                  <th style={th}>Price</th>
                </tr>
              </thead>

              <tbody>

                {orderItems.map((item,i)=>(

                  <tr key={i}>
                    <td style={td}>{item.name}</td>
                    <td style={td}>{item.quantity}</td>
                    <td style={td}>₹{item.price}</td>
                  </tr>

                ))}

              </tbody>

            </table>

            {/* 🔥 STATUS UPDATE */}

            <div style={{marginTop:"20px"}}>

              <select
                defaultValue=""
                onChange={(e)=>updateStatus(e.target.value)}
                style={statusSelect}
              >
                <option value="" disabled>
                  Change Status
                </option>
                <option value="Pending">Pending</option>
                <option value="Placed">Placed</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

            </div>

            <button
              style={closeBtn}
              onClick={()=>setSelectedOrder(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

/* STYLES */

const tableStyle={
  width:"100%",
  borderCollapse:"collapse",
  background:"white",
  boxShadow:"0 10px 25px rgba(0,0,0,0.07)",
  borderRadius:"10px",
  overflow:"hidden"
};

const th={
  padding:"14px",
  textAlign:"left",
  borderBottom:"1px solid #eee"
};

const td={
  padding:"14px",
  borderBottom:"1px solid #f1f1f1"
};

const viewBtn={
  background:"#1f7a4c",
  color:"white",
  border:"none",
  padding:"6px 12px",
  borderRadius:"6px",
  cursor:"pointer"
};

const modalOverlay={
  position:"fixed",
  top:0,
  left:0,
  width:"100%",
  height:"100%",
  background:"rgba(0,0,0,0.4)",
  display:"flex",
  justifyContent:"center",
  alignItems:"center"
};

const modalBox={
  background:"white",
  padding:"25px",
  borderRadius:"10px",
  width:"500px"
};

const closeBtn={
  marginTop:"20px",
  background:"#ccc",
  border:"none",
  padding:"10px",
  borderRadius:"6px",
  cursor:"pointer"
};

const statusSelect={
  padding:"10px",
  borderRadius:"6px",
  border:"1px solid #ddd"
};

export default Orders;