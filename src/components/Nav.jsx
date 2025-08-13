import { NavLink } from "react-router-dom";

const Nav = () => {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 no-underline ${
      isActive ? "text-red-500 font-bold" : "text-black font-normal"
    }`;

  return (
    <>
      <NavLink to="/" className={linkClasses}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkClasses}>
        About
      </NavLink>
      <NavLink to="/service" className={linkClasses}>
        Service
      </NavLink>
      <NavLink to="/product" className={linkClasses}>
        Product
      </NavLink>
      <hr />
    </>
  );
};

export default Nav;