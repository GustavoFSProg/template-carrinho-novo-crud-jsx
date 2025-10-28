import { Col, Row } from "react-bootstrap";
import { StoreItem } from "./components/StoreItem";
// import storeItems from "../data/items.json"
import { useEffect } from "react";
import api from "./api";
import { useShoppingCart } from "./contexts/ShoppingCartContext";
import Navbar from "./components/Navbar";

function App() {
  const { produtos, setProdutos } = useShoppingCart();

  // const [produtos, setProdutos ] = useState([])

  async function getProdutos() {
    const { data } = await api.get("/get-produtos");

    setProdutos(data);
  }

  useEffect(() => {
    getProdutos();
  }, []);

  // console.log(produtos)

  return (
    <>
      <Navbar />

      <h1>PRODUTOS</h1>
      <Row md={2} xs={1} lg={3} className="g-3">
        {produtos.map((item) => (
          <Col key={item.id}>
            <StoreItem {...item} />
          </Col>
        ))}
      </Row>
    </>
  );
}

export default App;
