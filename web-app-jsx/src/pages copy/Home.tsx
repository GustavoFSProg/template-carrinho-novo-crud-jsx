import { Col, Row } from "react-bootstrap"
import { Button, Card } from "react-bootstrap"
import { useShoppingCart } from "../contexts/ShoppingCartContext"
// import { StoreItem } from "../components/StoreItem"
// import storeItems from "../data/items.json"
import { useEffect } from "react"
import api from "../api"
import Moeda from "../utilities/Moeda"

export function Home() {
  const { produtos, setProdutos } = useShoppingCart()

  const {
    getItemQuantity,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart()
  // const quantity = getItemQuantity(id)
  

  async function getProdutos(){
    const {data} = await api.get('/get-products')

    setProdutos(data)
}

const quantity = getItemQuantity()

useEffect(() => {
    getProdutos()

},[])

  return (
    <>
      <h1>Store</h1>
      <Row md={2} xs={1} lg={3} className="g-3">
      {produtos.map(item => {
        return (
          <Card className="h-100">
          <Card.Img
            variant="top"
            src={item.image}
            height="200px"
            style={{ objectFit: "cover" }}
          />
          <Card.Body className="d-flex flex-column">
            <Card.Title className="d-flex justify-content-between align-items-baseline mb-4">
              <span className="fs-2">{item.name}</span>
              <span className="ms-2 text-muted">{Moeda.formatar(item.price)}</span>
    
              
            </Card.Title>
            <div className="mt-auto">
              {quantity === 0 ? (
                <Button className="w-100" onClick={() => increaseCartQuantity(item.id)}>
                  + Add To Cart
                </Button>
              ) : (
                <div
                  className="d-flex align-items-center flex-column"
                  style={{ gap: ".5rem" }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{ gap: ".5rem" }}
                  >
                    <Button onClick={() => decreaseCartQuantity(id)}>-</Button>
                    <div>
                      <span className="fs-3">{quantity}</span> in cart
                    </div>
                    <Button onClick={() => increaseCartQuantity(id)}>+</Button>
                  </div>
                  <Button
                    onClick={() => removeFromCart(item.id)}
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

        )
      }
      )}
      </Row>
    </>
  )
}
