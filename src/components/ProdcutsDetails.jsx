import { useNavigate, useParams } from "react-router-dom";

const ProdcutsDetails = () => {
    const navigate = useNavigate();
    const param = useParams();
    console.log(param);
    const goback = () =>{
        navigate("/product");
    }

  return (
    <>
    <h1>{`${param.name}`}</h1>
    <h2>Product Prize</h2> 
    <button onClick={goback}>Go Back</button>
    </>
  )
}

export default ProdcutsDetails