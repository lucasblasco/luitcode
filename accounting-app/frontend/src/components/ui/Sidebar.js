import React, { useState } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import CalculateIcon from "@mui/icons-material/Calculate";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SummarizeIcon from "@mui/icons-material/Summarize";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import LogoutIcon from "@mui/icons-material/Logout";

import { startLogout } from "../../actions/auth";

const SidebarWrapper = styled.nav`
  background: #2d3833;
  border-right: 1px solid #e5e5e5;
  bottom: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  left: 0;
  overflow: hidden;
  position: sticky;
  top: 0;
  transform: translateZ(0) scale(1, 1);
  width: ${(props) => (props.expand ? "15rem" : "4rem")};
  z-index: 1000;
  -webkit-transition: width 0.15s linear;
  transition: width 0.15s linear;

  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -o-user-select: none;
  user-select: none;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  color: #999;
  align-items: baseline;
  margin: 1rem;
`;

const MenuButton = styled(IconButton)`
  padding: 0;
`;

const Menu = styled.ul`
  outline: 0;
  margin: 0;
  margin-top: 0.5rem;
  padding: 0;
`;

const MenuItemContent = styled.li`
  width: ${(props) => (props.expand ? "15rem" : "4rem")};
  outline: 0;
  margin: 0;

  p {
    padding: 0;
    margin: 0;
    padding-left: 1rem;
  }
`;

const MenuItem = styled(Link)`
  position: relative;
  display: table;
  border-collapse: collapse;
  border-spacing: 0;
  color: #999;
  font-size: 14px;
  margin: 0.7rem 0;
  text-decoration: none;
  transform: translateZ(0) scale(1, 1);
  -webkit-transition: all 0.1s linear;
  transition: all 0.2s linear;

  :hover {
    color: #fff;
    background-color: #237a4d;
  }
`;

const MenuItemTex = styled.span`
  position: relative;
  display: table-cell;
  vertical-align: middle;
  padding-left: 0.3rem;
  width: ${(props) => (props.expand ? "15rem" : "4rem")};
  visibility: ${(props) => (props.expand ? "visible" : "hidden")};

  -webkit-transition: all 0.1s linear;
  transition: all 0.2s linear;
`;

const UserName = styled.h5`
  text-align: center;
  color: #999;
  font-size: 1rem;
  visibility: ${(props) => (props.expand ? "visible" : "hidden")};
`;

const Brand = styled(Link)`
  align-items: center;
  color: #999;
  display: ${(props) => (props.expand ? "flex" : "none")};
  justify-content: center;
  text-decoration: none;

  -webkit-transition: all 0.1s linear;
  transition: all 0.2s linear;
`;

const BrandName = styled.h4`
  color: #999;
  margin: 0;
  padding-left: 0.3rem;
`;

const Copyright = styled.h5`
  text-align: center;
  color: #999;
  visibility: ${(props) => (props.expand ? "visible" : "hidden")};

  a {
    text-decoration: none;
    color: #999;
  }
`;

export const Sidebar = () => {
  const dispatch = useDispatch();
  const { firstName, lastName } = useSelector((state) => state.auth);
  let [open, setOpen] = useState(false);

  const handleLogout = () => {
    dispatch(startLogout());
  };

  const handleToggle = () => {
    setOpen((open = !open));
  };

  return (
    <>
      <SidebarWrapper expand={open}>
        <Header>
          <Brand to="/" expand={open}>
            <CalculateIcon />
            <BrandName>AccountingApp</BrandName>
          </Brand>
          <MenuButton color="inherit" aria-label="menu" onClick={handleToggle} sx={{ p: 0 }}>
            <MenuIcon />
          </MenuButton>
        </Header>

        <Divider />

        <Menu>
          <MenuItemContent expand={open}>
            <MenuItem to="/">
              <p>
                <DashboardIcon />
              </p>
              <MenuItemTex expand={open}>Panel</MenuItemTex>
            </MenuItem>
          </MenuItemContent>
          <MenuItemContent expand={open}>
            <MenuItem to="/vouchers">
              <p>
                <SummarizeIcon />
              </p>
              <MenuItemTex expand={open}>Comprobantes</MenuItemTex>
            </MenuItem>
          </MenuItemContent>
          <MenuItemContent expand={open}>
            <MenuItem to="/customers">
              <p>
                <AccountCircleIcon />
              </p>
              <MenuItemTex expand={open}>Clientes</MenuItemTex>
            </MenuItem>
          </MenuItemContent>
          <MenuItemContent expand={open}>
            <MenuItem to="/files/upload">
              <p>
                <UploadFileIcon />
              </p>
              <MenuItemTex expand={open}>Subir archivo</MenuItemTex>
            </MenuItem>
          </MenuItemContent>
          <MenuItemContent expand={open}>
            <MenuItem to="/files">
              <p>
                <FileDownloadIcon />
              </p>
              <MenuItemTex expand={open}>Archivos</MenuItemTex>
            </MenuItem>
          </MenuItemContent>
        </Menu>

        <Box sx={{ flexGrow: 1 }} />
        <Divider />

        <Menu className="logout">
          <UserName expand={open}>
            {firstName} {lastName}
          </UserName>
          <MenuItemContent expand={open}>
            <MenuItem to="/login" onClick={handleLogout}>
              <p>
                <LogoutIcon />
              </p>
              <MenuItemTex expand={open}>Salir</MenuItemTex>
            </MenuItem>
          </MenuItemContent>

          <Copyright expand={open}>
            {"Copyright © "}
            <a color="inherit" href="https://luitcode.com">
              LUITCODE
            </a>{" "}
            {new Date().getFullYear()}
            {"."}
          </Copyright>
        </Menu>
      </SidebarWrapper>
    </>
  );
};
