import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function OrderTracking(){

  const { id } = useParams();

  const [order,setOrder] = useState(null);

  useEffect(()=>{
    fetchOrder();
  },[]);

  const fetchOrder = async () => {

    const token = localStorage.getItem("token");

    const res = await axios.get(
      `http://localhost:5000/api/orders/${id}`,
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    );

    setOrder(res.data.order);

  };

  if(!order) return <p>Loading...</p>;

  const steps = [
    "Pending",
    "Confirmed",
    "Out for Delivery",
    "Delivered"
  ];

  const currentStep = steps.indexOf(order.order_status);

  return(

    <div style={{padding:"30px"}}>

      <h2 style={{color:"#1f7a4c"}}>
        Order #{order.id}
      </h2>

      <div style={timelineContainer}>

        {steps.map((step,index)=>{

          const completed = index <= currentStep;

          return(

            <div key={index} style={stepWrapper}>

              <div style={{
                ...circle,
                background: completed ? "#1f7a4c" : "#ccc"
              }}>
                {completed ? "✔" : ""}
              </div>

              <p style={{
                marginTop:"10px",
                color: completed ? "#1f7a4c" : "#999"
              }}>
                {step}
              </p>

              {index !== steps.length-1 && (
                <div style={{
                  ...line,
                  background: index < currentStep ? "#1f7a4c" : "#ccc"
                }}/>
              )}

            </div>

          );

        })}

      </div>

    </div>

  );

}

/* STYLES */

const timelineContainer={
  display:"flex",
  justifyContent:"space-between",
  marginTop:"40px",
  position:"relative"
};

const stepWrapper={
  textAlign:"center",
  flex:1,
  position:"relative"
};

const circle={
  width:"40px",
  height:"40px",
  borderRadius:"50%",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  color:"white",
  margin:"0 auto"
};

const line={
  position:"absolute",
  top:"20px",
  left:"50%",
  width:"100%",
  height:"4px",
  zIndex:"-1"
};

export default OrderTracking;