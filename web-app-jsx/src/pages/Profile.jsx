import styled from "styled-components";
import api from "../api";
import { useEffect, useState } from "react";
import Moeda from "../utilities/Moeda";
import { useShoppingCart } from "../contexts/ShoppingCartContext";
import { Button } from "react-bootstrap";

const Container = styled.div`
  display: "flex";
  width: 100vw;
  height: 100vh;
  justify-content: center;
  align-items: center;
`;

export function Profile() {
  const [prod, setProd] = useState({});
  const [imagens, setImagens] = useState([]);

  const ID = localStorage.getItem("ID-PROD");

  async function getOneProduct() {
    const { data } = await api.get(`/get-one/${ID}`);

    setProd(data);
  }

  async function getImages() {
    const { data } = await api.get(`/get-product-images/${ID}`);

    setImagens(data);
  }

  const {
    getItemQuantity,
    increaseCartQuantity,
    // decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart();
  //   const quantity = getItemQuantity(id);

  useEffect(() => {
    getOneProduct();
    getImages();
  }, []);

  return (
    <Container>
      {/* <h1>Profile</h1> */}

      <br />
      <br />
      <h1>{prod.name}</h1>
      <br />
      <br />
      <div style={{ display: "flex", width: "100%" }}>
        <img src={prod.image} width="450" height="450" alt="image" />
        <br />
        <br />
        <div style={{ marginLeft: "160px", width: "50%" }}>
          {imagens.map((item) => {
            return (
              <>
                <img src={item.images} width="280" height="280" alt="imagens" />
              </>
            );
          })}
        </div>
      </div>
      <p>
        <h3>{Moeda.formatar(prod.price)}</h3>
      </p>
      <br />
      <br />
      <Button className="w-100" onClick={() => increaseCartQuantity(prod.id)}>
        + Add To Cart
      </Button>
      <br />
      <br />
      <br />
    </Container>
  );
}
