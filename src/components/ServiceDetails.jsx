import { useNavigate } from "react-router-dom"

const ServiceDetails = () => {
  const navigate = useNavigate();

   return (
    <>
    <h1>Services detail</h1>
    <button onClick={()=> navigate(-1)}>Go back</button>
    </>
  )
}

export default ServiceDetails