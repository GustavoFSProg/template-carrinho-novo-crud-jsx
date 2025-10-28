import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Checkout() {
  const [select, setSelect] = useState("");

  const navigate = useNavigate();

  if (select === "pix") {
    // console.log(` Selecionou o PIX! ${select}`);

    navigate("/pix");
  }

  if (select === "boleto") {
    // console.log(` Selecionou o Boleto! ${select}`);
    navigate("/boleto");
  }

  if (select === "cartao") {
    // console.log(` Selecionou o CARTÃO! ${select}`);

    navigate("/cartao");
  }

  return (
    <div>
      <h2>CHECKOUT</h2>
      <br />
      <h4>Forma de Pagamento:</h4>
      <input
        style={{ marginBottom: "14px" }}
        type="radio"
        name="webmaster"
        value="pix"
        onClick={() => setSelect("pix")}
      />{" "}
      Pix
      <br />
      <input
        style={{ marginBottom: "14px" }}
        type="radio"
        name="webmaster"
        value="boleto"
        onClick={() => setSelect("boleto")}
      />{" "}
      Boleto
      <br />
      <input
        style={{ marginBottom: "14px" }}
        type="radio"
        name="webmaster"
        value="cartao"
        onClick={() => setSelect("cartao")}
      />{" "}
      Cartão de Credito
      <br />
      {select}
    </div>
  );
}
