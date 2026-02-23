import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useName } from "../context/NameContext";
import React from "react";

const Header = () => {
  const { name } = useName();
  return (
    <AppBar position="static" sx={{ backgroundColor: "#b5838d" }}>
      <Toolbar>         
        <h2 style={{ marginRight: "auto", color: "white"}}>
          Welcome {name} to Codecraft Intranet
        </h2>
        <Button component={Link} to="/" color="inherit" sx={{ textTransform: "none" }}>Home</Button>
        <Button component={Link} to="/EmployeeManagement" color="inherit" sx={{ textTransform: "none" }}>Employee Management</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;