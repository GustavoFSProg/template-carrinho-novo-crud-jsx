// import { Col, Row } from "react-bootstrap"
// import { StoreItem } from "../components/StoreItem"
// import storeItems from "../data/items.json"
// import { useEffect } from "react"

// export function Store() {
//     const { produtos, setProdutos } = useShoppingCart()
  

//   async function getProdutos(){
//     const {data} = await api.get('/get-products')

//     setProdutos(data)
// }

// useEffect(() => {
//     getProdutos()

// },[])
//   return (
//     <>
//       <h1>Store</h1>
//       <Row md={2} xs={1} lg={3} className="g-3">
//         {/* {produtos.map(item => (
//           <Col key={item.id}>
//             <img src={item.image}/>
//             <p>{item.name}</p>
//             <p>{item.price}</p> */}
            
//           </Col>
//         ))}
//       </Row>
//     </>
//   )
// }
