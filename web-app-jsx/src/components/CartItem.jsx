import { Button, Stack } from "react-bootstrap";
import { useShoppingCart } from "../contexts/ShoppingCartContext";

// import storeItems from "../data/items.json"
// import { formatCurrency } from "../utilities/formatCurrency"
import Moeda from "../utilities/Moeda";
// import { useEffect, useState } from "react"
// import api from "../api"

export function CartItem({ id, quantity }) {
  const { removeFromCart } = useShoppingCart();

  const { produtos } = useShoppingCart();

  // console.log(`produtos: ${produtos}`)

  // const [produtos, setProdutos ] = useState([])

  // async function getProdutos(){
  //     const {data} = await api.get('/get-products')

  //     setProdutos(data)
  // }

  // useEffect(() => {
  //     getProdutos()

  // },[])

  const item = produtos.find((i) => i.id === id);
  if (item == null) return null;

  return (
    <Stack direction="horizontal" gap={2} className="d-flex align-items-center">
      <img
        src={item.image}
        style={{ width: "125px", height: "75px", objectFit: "cover" }}
      />
      <div className="me-auto">
        <div>
          {item.name}{" "}
          {quantity > 1 && (
            <span className="text-muted" style={{ fontSize: ".65rem" }}>
              x{quantity}
            </span>
          )}
        </div>
        <div className="text-muted" style={{ fontSize: ".75rem" }}>
          {Moeda.formatar(item.price)}
        </div>
      </div>
      <div> {Moeda.formatar(item.price * quantity)}</div>
      <Button
        variant="outline-danger"
        size="sm"
        onClick={() => removeFromCart(item.id)}
      >
        &times;
      </Button>
    </Stack>
  );
}
