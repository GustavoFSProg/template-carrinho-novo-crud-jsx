import { Offcanvas, Stack } from "react-bootstrap";
import { useShoppingCart } from "../contexts/ShoppingCartContext";
import { CartItem } from "./CartItem";
// import storeItems from "../data/items.json"
import Moeda from "../utilities/Moeda";
import { useEffect, useState } from "react";
import api from "../api";
import { AiFillPlusCircle } from "react-icons/ai";
import { HiMiniMinusCircle } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

export function ShoppingCart({ isOpen }) {
  const {
    closeCart,
    cartItems,
    increaseCartQuantity,
    getItemQuantity,
    decreaseCartQuantity,
  } = useShoppingCart();

  const [produtos, setProdutos] = useState([]);

  // const navigate = useNavigate();

  async function getProdutos() {
    const { data } = await api.get("/get-produtos");

    setProdutos(data);
  }

  function goToCheckout() {
    // navigate("/checkout");
  }

  useEffect(() => {
    getProdutos();
  }, []);

  return (
    <Offcanvas show={isOpen} onHide={closeCart} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Carrinho de compras</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Stack gap={3}>
          {cartItems.map((item) => (
            <div key={item.id}>
              <CartItem key={item.id} {...item} />
              {/* <button onClick={() => increaseCartQuantity(item.id)}> */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <HiMiniMinusCircle
                  style={{
                    fontSize: "29px",
                    cursor: "pointer",
                    marginRight: "8px",
                  }}
                  onClick={() => decreaseCartQuantity(item.id)}
                />
                {getItemQuantity(item.id)}
                <AiFillPlusCircle
                  style={{
                    fontSize: "27px",
                    marginLeft: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => increaseCartQuantity(item.id)}
                />
                {/* </button> */}
              </div>

              {/* <p>
            Quantidade:
            <span style={{marginLeft: '5px'}}>


            {getItemQuantity(item.id)}
            </span>
            </p>  */}
              <hr />
            </div>
          ))}
          <div className="ms-auto fw-bold fs-5">
            Total{" "}
            {Moeda.formatar(
              cartItems.reduce((total, cartItem) => {
                const item = produtos.find((i) => i.id === cartItem.id);
                return total + (item?.price || 0) * cartItem.quantity;
              }, 0)
            )}
          </div>
          <button onClick={goToCheckout}>CHECKOUT</button>
          {/* <select name="select">
            <option value="valor1">Valor 1</option>
            <option value="valor2" selected>
              Valor 2
            </option>
            <option value="valor3">Valor 3</option>
          </select> */}
        </Stack>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
