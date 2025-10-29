import React, { useContext } from "react";
import Wrapper from "./wrapper";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";
import SearchBox from "./SearchBox";
import { AppContext } from "../context/AppContext";
import { useCallback } from "react";
const Header = () => {
  const { state } = useContext(AppContext);
  return (
    <header>
      <Wrapper>
        <div className="appHeader">
          <div className="headerLeft">
            <Link to="/">
              <img src={logo} alt="" width={85} />
            </Link>
            <Link to="/favorates">
              <div className="favCount">
                <span className="count">{state.favorites.length}</span>
              </div>
              Favorates
            </Link>
          </div>
          <SearchBox />
        </div>
      </Wrapper>
    </header>
  );
};

export default Header;
