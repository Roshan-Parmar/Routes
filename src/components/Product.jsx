import { useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();
  const ProductHander = (name) => {
    navigate(`/product/detail/${name}`);
  }

  return (
    <>
    <div onClick={(e)=> ProductHander("necklace...")}>
    necklace
    <p>Price: $50</p>
    <h3>see details</h3>
    </div>
    <div onClick={(e)=> ProductHander("ring...")}>
     ring
     <p>Price: $30</p>
     <h3>see details</h3>
    </div>
    <div onClick={(e)=> ProductHander("bracelet...")}>
     bracelet 
    <p>Price: $20</p> 
    <h3>see details</h3>
    </div>
    </>
  )
}

export default Product
