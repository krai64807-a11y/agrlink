import { useEffect, useState } from "react";
import axios from "axios";

function CropList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "https://agrilink1.onrender.com/api/products"
        );
        setProducts(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ margin: 50 }}>
      <h2>All Crops</h2>

      {products.map((product) => (
        <div key={product.id} style={{ marginBottom: 20 }}>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <p>Price: ₹{product.price}</p>
          <p>Farmer: {product.farmer?.name}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default CropList;