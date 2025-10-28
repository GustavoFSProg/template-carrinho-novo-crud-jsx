import { useState } from "react";

export function Boleto() {
  const [select, setSelect] = useState("");
  const [cartao, setCartao] = useState("");

  return (
    <div>
      <h2>Boleto</h2>
      <br />
      <h4>Gerar Boleto:</h4>
      <form>
        {/* <input
          style={{
            width: "40%",
            borderRadius: "7px",
            height: "40px",
            padding: "15px",
          }}
          type="text"
          value={cartao}
          onChange={(e) => setCartao(e.target.value)}
        />
        <br />
        <br /> */}
        <button type="submit">GERAR BOLETO</button>
      </form>
      <br />
    </div>
  );
}
