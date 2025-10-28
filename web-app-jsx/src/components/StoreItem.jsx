import { Button, Card } from "react-bootstrap";
import { useShoppingCart } from "../contexts/ShoppingCartContext";
import Moeda from "../utilities/Moeda";
import { useNavigate } from "react-router-dom";

export function StoreItem({ id, name, price, image }) {
  const {
    getItemQuantity,
    increaseCartQuantity,
    // decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart();
  const quantity = getItemQuantity(id);

  // className="fs-2"
  const navigate = useNavigate();

  async function handleClick(id) {
    localStorage.setItem("ID-PROD", id);

    navigate("/profile");
  }

  return (
    <Card className="h-100">
      <button style={{ border: "none" }} onClick={() => handleClick(id)}>
        <Card.Img
          variant="top"
          src={image}
          height="200px"
          style={{ objectFit: "cover" }}
        />
      </button>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="d-flex justify-content-between align-items-baseline mb-4">
          <span style={{ fontSize: "25px" }}>{name}</span>
          <span className="ms-2 text-muted">{Moeda.formatar(price)}</span>
        </Card.Title>

        <div className="mt-auto">
          {quantity === 0 ? (
            <Button className="w-100" onClick={() => increaseCartQuantity(id)}>
              + Add To Cart
            </Button>
          ) : (
            <div
              className="d-flex align-items-center flex-column"
              style={{ gap: ".5rem" }}
            >
              {/* <div
                className="d-flex align-items-center justify-content-center"
                style={{ gap: ".5rem" }}
              >
                <Button onClick={() => decreaseCartQuantity(id)}>-</Button>
                <div>
                  <span className="fs-3">{quantity}</span> in cart
                </div>
                <Button onClick={() => increaseCartQuantity(id)}>+</Button>
              </div> */}
              <Button
                onClick={() => removeFromCart(id)}
                variant="danger"
                size="sm"
              >
                Remove
              </Button>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
