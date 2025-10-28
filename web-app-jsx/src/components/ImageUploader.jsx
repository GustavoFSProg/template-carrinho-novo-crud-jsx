import { useCallback, useState } from "react";
import Dropzone from "react-dropzone";
// import type { AxiosResponse } from "axios";
import { styled } from "styled-components";
// import "../../app/globals.css";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 0.5rem;
  padding: 3rem;
  margin: 2rem;
`;
const Message = styled.div`
  padding: 3rem;
  border-radius: 0.5rem;
  border: 1px dashed darkgray;
`;

let Name = "";
let Preco = "";
let Descricao = "";
let Subtotal = "";
let Quantity = "";

const ImageUploader = () => {
  const [uploading, setUploading] = useState(false);
  // const [progress, setProgress] = useState<number>(0)
  const [setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  // const [subtotal, setSubtotal] = useState("0");
  // const [quantity, setQuantity] = useState("1");
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const handleDropAsync = useCallback(async (acceptedFiles, fileRejections) => {
    if (fileRejections.length > 0) {
      console.log("Rejected files:", fileRejections);
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      console.log(`NOME: ${name}`),
        acceptedFiles.forEach((file) => formData.append("image", file));
      formData.append("name", Name);
      formData.append("price", Preco);
      formData.append("description", Descricao);
      // formData.append("subtotal", subtotal);
      // formData.append("subtotal", subtotal);
      // formData.append("quantity", quantity);

      const response = await api.post("/create-product", formData, {
        onUploadProgress: (event) => {
          const progress = Math.round(
            (event.loaded * 100) / (event.total || 1)
          );
          console.log(`As imagens estão ${progress}% carregadas...`);
        },
      });

      setUploading(false);
      const newUploadedImages = response.data;
      setProducts(newUploadedImages);

      navigate("/store");

      return alert("PRODUTO CADASTRADO!");
    } catch (error) {
      console.error("Error uploading images:", error);
      setUploading(false);
    }
  }, []);

  const onDropCallback = useCallback(
    (acceptedFiles, fileRejections) => {
      handleDropAsync(acceptedFiles, fileRejections).catch((error) => {
        console.error("Error in handleDropAsync:", error);
      });
    },
    [handleDropAsync]
  );

  function handleInputs(event) {
    event.preventDefault();

    Name = name;
    Preco = price;
    Descricao = description;

    setOpen(true);

    return console.log(`MEU:${name}`);
  }
  // accept={{ 'imagem/*': [] }}

  return (
    <>
      {open === true ? (
        <>
          {" "}
          <Dropzone onDrop={onDropCallback} multiple>
            {({ getRootProps, getInputProps }) => (
              <div
                className="flex w-full bg-slate-400 h-40 text-black
                rounded
                justify-center
                items-center"
                style={{
                  display: "flex",
                  width: "100vw",
                  background: "lightgray",
                  height: "200px",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                {...getRootProps()}
              >
                <input {...getInputProps()} />

                <Message>
                  Arraste e solte as imagens aqui ou clique para selecionar.
                </Message>
                {uploading && <p>Carregando...</p>}
              </div>
            )}
          </Dropzone>{" "}
        </>
      ) : (
        <h5>
          PREENCHA OS CAMPOS E DEPOIS CLIQUE NO BOTÃO PARA ABRIR O CADASTRO DE
          IMAGENS!
        </h5>
      )}

      <div
        className="flex w-100 max-md:justify-start justify-center 
items-center
text-black mt-20"
      >
        <form
          onSubmit={handleInputs}
          className="flex flex-col h-60  justify-center w-full
 items-center            text-white"
        >
          <div
            className="flex w-100 flex-col max-md:justify-start justify-center items-center

text-black mt-2 "
          >
            {/* <span>Nome:</span> */}
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome"
              className="bg-slate-200 w-80 p-3 text-base mt-2 
           rounded text-stone-800"
            />

            <br />

            {/* <span className="-mt-2">Preço:</span> */}
            <input
              type="text"
              id="preco"
              name="preco"
              value={price}
              placeholder="Preço"
              onChange={(e) => setPrice(e.target.value)}
              className="bg-slate-200 w-80 p-3 text-base mt-2 
           rounded text-stone-800"
            />
            <br />
            {/* <span className="-mt-2">Descrição:</span> */}
            <input
              type="text"
              className="bg-slate-200 w-80 p-3 text-base   mt-2 
           rounded text-stone-800"
              id="descricao"
              name="descricao"
              value={description}
              placeholder="Descrição"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            className="flex w-80 items-center justify-center 
      bg-slate-500 p-3 
      text-sm mt-5 rounded text-slate-200"
            type="submit"
          >
            ADICIONAR IMAGENS
          </button>
        </form>
      </div>
      <br />

      {/* {products !== initialState && (
        <div>
          <h3>Produtos carregados:</h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {products.map((product, index) => (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <img src={product.image} alt={String(index)} width="160" />
                <p> ID produto: {product.id}</p>
                <p>Nome do produto: {product.name}</p>
                <p>Preço: {product.price}</p>
                <p>Data de cadastro: {product.createdAt}</p>
                <p>Data de atualização: {product.updatedAt}</p>
              </div>
            ))}
          </div>
        </div>
      )} */}
    </>
  );
};

export default ImageUploader;
