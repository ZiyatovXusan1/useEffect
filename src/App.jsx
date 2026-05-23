import React, { useEffect, useState } from "react";
import "./App.css";
import { Button, Modal } from "antd";

function App() {
  const [products, setProducts] = useState([]);
  const [clickedProducts, setClickedProducts] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((json) => setProducts(json))
      .catch((error) => console.log(error));
  }, []);

  const showModal = (product) => {
    setClickedProducts(product);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      {products.map((product) => (
        <div className="productCont" key={product.id}>
          <img src={product.image} alt="" />

          <h1>{product.title}</h1>

          <p>
            {product.description
              .split(" ")
              .slice(0, 20)
              .join(" ")}
            ...
          </p>

          <h3>${product.price}</h3>

          <Button
            type="primary"
            onClick={() => showModal(product)}
          >
            Product Details
          </Button>
        </div>
      ))}

      <Modal
  open={isModalOpen}
  footer={false}
  onCancel={handleCancel}
>
  {clickedProducts && (
    <div className="modalContent">

      <img
        className="modalImg"
        src={clickedProducts.image}
        alt=""
      />

      <h1 className="modalTitle">
        {clickedProducts.title}
      </h1>

      <p className="modalDesc">
        {clickedProducts.description}
      </p>

      <h3 className="modalPrice">
        ${clickedProducts.price}
      </h3>

    </div>
  )}
</Modal>
    </div>
  );
}

export default App;