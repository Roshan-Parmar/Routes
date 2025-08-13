import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom"

const Service = () => {
  const navigate = useNavigate();
  const OnMore = () => {
    navigate("service/details");
  };
  
  return (
    <>
      <h1>Services</h1>
      <button onClick={OnMore}>More</button>
      <hr/>
      <Outlet/>
    </>
  );
};

export default Service;
