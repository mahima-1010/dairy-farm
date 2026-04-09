import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard(){

  const [orders,setOrders]=useState([]);
  const [products,setProducts]=useState([]);
  const [topProducts,setTopProducts]=useState([]);
  const [stats,setStats]=useState({
    totalOrders:0,
    totalRevenue:0,
    totalProducts:0,
    totalUsers:0
  });

  useEffect(()=>{
    loadData();
  },[]);

  const loadData=async()=>{

    try{

      const [
        ordersRes,
        productsRes,
        topProductsRes,
        statsRes
      ] = await Promise.all([
        axios.get("http://localhost:5000/api/admin/orders"),
        axios.get("http://localhost:5000/api/admin/products"),
        axios.get("http://localhost:5000/api/admin/top-products"),
        axios.get("http://localhost:5000/api/admin/stats")
      ]);

      setOrders(ordersRes.data.orders || []);
      setProducts(productsRes.data.products || []);
      setTopProducts(topProductsRes.data.products || []);
      setStats(statsRes.data);

    }catch(err){
      console.error("Dashboard error:", err);
    }

  };

  /* ORDERS PER DAY */

  const ordersByDate={};

  orders.forEach(o=>{

    const date=new Date(o.created_at)
      .toLocaleDateString();

    ordersByDate[date]=(ordersByDate[date]||0)+1;

  });

  const ordersChart={
    labels:Object.keys(ordersByDate),
    datasets:[
      {
        label:"Orders",
        data:Object.values(ordersByDate),
        backgroundColor:"#1f7a4c"
      }
    ]
  };

  /* REVENUE PER DAY */

  const revenueByDate={};

  orders.forEach(o=>{

    const date=new Date(o.created_at)
      .toLocaleDateString();

    revenueByDate[date]=(revenueByDate[date]||0)
      +Number(o.final_amount);

  });

  const revenueChart={
    labels:Object.keys(revenueByDate),
    datasets:[
      {
        label:"Revenue",
        data:Object.values(revenueByDate),
        borderColor:"#4caf50",
        backgroundColor:"#4caf50",
        tension:0.3
      }
    ]
  };

  /* TOP PRODUCTS */

  const topProductsChart={
    labels:topProducts.map(p=>p.name),
    datasets:[
      {
        label:"Units Sold",
        data:topProducts.map(p=>p.total_sold),
        backgroundColor:"#ff9800"
      }
    ]
  };

  return(

    <div>

      <h1 style={{
        color:"#1f7a4c",
        marginBottom:"30px"
      }}>
        Dashboard
      </h1>

      {/* 🔥 STATS (NOW FROM API) */}

      <div style={statsGrid}>

        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
        />

        <StatCard
          title="Total Revenue"
          value={"₹"+stats.totalRevenue}
        />

        <StatCard
          title="Products"
          value={stats.totalProducts}
        />

        <StatCard
          title="Users"
          value={stats.totalUsers}
        />

      </div>

      {/* CHARTS */}

      <div style={chartGrid}>

        <div style={chartBox}>
          <h3>Orders Per Day</h3>
          <Bar data={ordersChart} />
        </div>

        <div style={chartBox}>
          <h3>Revenue Per Day</h3>
          <Line data={revenueChart} />
        </div>

        <div style={chartBox}>
          <h3>Top Selling Products</h3>
          <Bar data={topProductsChart} />
        </div>

      </div>

    </div>

  );

}

/* CARD COMPONENT */

function StatCard({title,value}){

  return(

    <motion.div
      whileHover={{scale:1.05}}
      style={{
        background:"white",
        padding:"25px",
        borderRadius:"12px",
        boxShadow:"0 10px 25px rgba(0,0,0,0.07)",
        textAlign:"center"
      }}
    >

      <h3 style={{color:"#888"}}>{title}</h3>

      <h2 style={{
        color:"#1f7a4c",
        fontSize:"30px"
      }}>
        {value}
      </h2>

    </motion.div>

  );

}

/* STYLES */

const statsGrid={
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
  gap:"20px",
  marginBottom:"40px"
};

const chartGrid={
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"30px"
};

const chartBox={
  background:"white",
  padding:"20px",
  borderRadius:"12px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.07)"
};

export default Dashboard;