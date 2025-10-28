import { useState } from "react";
import styled from "styled-components";

const Input = styled.input`
  width: 40%;
  border-radius: 7px;
  height: 40px;
  padding: 15px;

  @media screen and (max-width: 800px) {
    width: 80%;
  }
`;

export function Cartao() {
  const [select, setSelect] = useState("");
  const [cartao, setCartao] = useState("");

  return (
    <div>
      <h2>Cartao</h2>
      <br />
      <h4>Digite o número do Cartão:</h4>
      <form>
        <Input
          style={{}}
          type="text"
          value={cartao}
          onChange={(e) => setCartao(e.target.value)}
        />
        <br />
        <br />
        <button type="submit">CONTINUAR</button>
      </form>
      <br />
    </div>
  );
}
