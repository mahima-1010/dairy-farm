import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Products() {

  const [products,setProducts]=useState([]);
  const [search,setSearch]=useState("");
  const [category,setCategory]=useState("All");

  const [showModal,setShowModal]=useState(false);
  const [editingProduct,setEditingProduct]=useState(null);

  const [currentPage,setCurrentPage]=useState(1);
  const productsPerPage=5;

  const [form,setForm]=useState({
    name:"",
    price:"",
    stock:"",
    category:"",
    description:"",
    image:null
  });

  useEffect(()=>{
    fetchProducts();
  },[]);

  const fetchProducts=async()=>{

    const res=await axios.get(
      "http://localhost:5000/api/admin/products"
    );

    const sorted=res.data.products.sort((a,b)=>a.id-b.id);

    setProducts(sorted);
  };

  const deleteProduct=async(id)=>{

    if(!window.confirm("Delete this product?")) return;

    await axios.delete(
      `http://localhost:5000/api/admin/products/${id}`
    );

    fetchProducts();
  };

  const openAddModal=()=>{

    setEditingProduct(null);

    setForm({
      name:"",
      price:"",
      stock:"",
      category:"",
      description:"",
      image:null
    });

    setShowModal(true);
  };

  const openEditModal=(product)=>{

    setEditingProduct(product);

    setForm({
      name:product.name || "",
      price:product.price || "",
      stock:product.stock || "",
      category:product.category || "",
      description:product.description || "",
      image:product.image || null
    });

    setShowModal(true);
  };

  const handleChange=(e)=>{

    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

  };

  const handleImageChange=(e)=>{

    setForm({
      ...form,
      image:e.target.files[0]
    });

  };

  const handleSubmit=async()=>{

    try{

      const formData=new FormData();

      formData.append("name",form.name);
      formData.append("price",form.price);
      formData.append("stock",form.stock);
      formData.append("category",form.category);
      formData.append("description",form.description);

      if(form.image && typeof form.image !== "string"){
        formData.append("image",form.image);
      }

      if(editingProduct){

        await axios.put(
          `http://localhost:5000/api/admin/products/${editingProduct.id}`,
          formData,
          {headers:{"Content-Type":"multipart/form-data"}}
        );

      }else{

        await axios.post(
          "http://localhost:5000/api/admin/products",
          formData,
          {headers:{"Content-Type":"multipart/form-data"}}
        );

      }

      setShowModal(false);
      fetchProducts();

    }catch(err){
      console.error(err);
    }

  };

  const filteredProducts=products.filter(p=>{

    const matchSearch=p.name.toLowerCase().includes(
      search.toLowerCase()
    );

    const matchCategory=
      category==="All" || p.category===category;

    return matchSearch && matchCategory;

  });

  const indexOfLast=currentPage*productsPerPage;
  const indexOfFirst=indexOfLast-productsPerPage;

  const currentProducts=filteredProducts.slice(indexOfFirst,indexOfLast);

  const totalPages=Math.ceil(filteredProducts.length/productsPerPage);

  return(
    <div>

      <div style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:"20px"
      }}>

        <h1 style={{color:"#1f7a4c"}}>Products</h1>

        <button style={addBtn} onClick={openAddModal}>
          + Add Product
        </button>

      </div>

      <div style={{display:"flex",gap:"10px",marginBottom:"20px"}}>

        <input
          placeholder="Search products..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          style={searchInput}
        />

        <select
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
          style={searchInput}
        >
          <option>All</option>
          <option>Milk</option>
          <option>Dairy</option>
        </select>

      </div>

      <div style={tableWrapper}>

        <table style={tableStyle}>

          <thead>
            <tr style={{background:"#f6fbf7"}}>
              <th style={th}>ID</th>
              <th style={th}>Image</th>
              <th style={th}>Name</th>
              <th style={th}>Price</th>
              <th style={th}>Stock</th>
              <th style={th}>Category</th>
              <th style={th}>Description</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>

            {currentProducts.map(product=>(

              <motion.tr
                key={product.id}
                whileHover={{background:"#f9fdfb"}}
                style={{
                  background: product.stock <= 5 ? "#fff3f3" : "white"
                }}
              >

                <td style={td}>{product.id}</td>

                <td style={td}>
                  <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    style={{width:"50px",borderRadius:"6px"}}
                    alt=""
                  />
                </td>

                <td style={td}>{product.name}</td>

                <td style={td}>₹{product.price}</td>

                <td style={{
                  ...td,
                  color: product.stock <= 5 ? "#e53935" : "#333",
                  fontWeight: product.stock <= 5 ? "bold" : "normal"
                }}>
                  {product.stock}
                </td>

                <td style={td}>{product.category}</td>

                <td style={td}>{product.description}</td>

                <td style={td}>

                  <button
                    style={editBtn}
                    onClick={()=>openEditModal(product)}
                  >
                    Edit
                  </button>

                  <button
                    style={deleteBtn}
                    onClick={()=>deleteProduct(product.id)}
                  >
                    Delete
                  </button>

                </td>

              </motion.tr>

            ))}

          </tbody>

        </table>

      </div>

      <div style={{
        display:"flex",
        justifyContent:"center",
        marginTop:"20px",
        gap:"10px"
      }}>

        {Array.from({length:totalPages},(_,i)=>(

          <button
            key={i}
            onClick={()=>setCurrentPage(i+1)}
            style={{
              padding:"8px 14px",
              border:"none",
              borderRadius:"6px",
              cursor:"pointer",
              background:currentPage===i+1?"#1f7a4c":"#eee",
              color:currentPage===i+1?"white":"#333"
            }}
          >
            {i+1}
          </button>

        ))}

      </div>

      {showModal &&(

        <div style={modalOverlay}>

          <div style={modalBox}>

            <h2>
              {editingProduct?"Edit Product":"Add Product"}
            </h2>

            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={input}/>
            <input name="price" placeholder="Price" value={form.price} onChange={handleChange} style={input}/>
            <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} style={input}/>
            <input name="category" placeholder="Category" value={form.category} onChange={handleChange} style={input}/>

            <input type="file" onChange={handleImageChange} style={input}/>

            {form.image && typeof form.image==="string" && (
              <img
                src={`http://localhost:5000/uploads/${form.image}`}
                style={{width:"100px",margin:"auto"}}
                alt=""
              />
            )}

            {form.image && typeof form.image!=="string" && (
              <img
                src={URL.createObjectURL(form.image)}
                style={{width:"100px",margin:"auto"}}
                alt=""
              />
            )}

            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} style={input}/>

            <div style={{display:"flex",gap:"10px"}}>

              <button style={saveBtn} onClick={handleSubmit}>
                Save
              </button>

              <button style={cancelBtn} onClick={()=>setShowModal(false)}>
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

/* STYLES */

const tableWrapper={
  background:"white",
  borderRadius:"12px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.07)",
  overflow:"hidden"
};

const tableStyle={width:"100%",borderCollapse:"collapse"};

const th={padding:"14px",textAlign:"left",borderBottom:"1px solid #eee"};
const td={padding:"14px",borderBottom:"1px solid #f1f1f1"};

const addBtn={
  background:"#1f7a4c",
  color:"white",
  border:"none",
  padding:"10px 16px",
  borderRadius:"6px",
  cursor:"pointer"
};

const editBtn={
  background:"#66bb6a",
  border:"none",
  color:"white",
  padding:"6px 12px",
  borderRadius:"5px",
  marginRight:"6px",
  cursor:"pointer"
};

const deleteBtn={
  background:"#ef5350",
  border:"none",
  color:"white",
  padding:"6px 12px",
  borderRadius:"5px",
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
  width:"350px",
  display:"flex",
  flexDirection:"column",
  gap:"10px"
};

const input={
  padding:"10px",
  border:"1px solid #ddd",
  borderRadius:"6px"
};

const saveBtn={
  background:"#1f7a4c",
  color:"white",
  border:"none",
  padding:"10px",
  borderRadius:"6px",
  cursor:"pointer"
};

const cancelBtn={
  background:"#ccc",
  border:"none",
  padding:"10px",
  borderRadius:"6px",
  cursor:"pointer"
};

const searchInput={
  padding:"10px",
  border:"1px solid #ddd",
  borderRadius:"6px"
};

export default Products;
