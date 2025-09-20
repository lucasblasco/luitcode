import React from "react";
import { Stack } from "@chakra-ui/react";
import { NavLink } from "./";

const LINKS = [
  {
    href: "/#banner",
    label: "Inicio",
  },
  {
    href: "/#services",
    label: "Servicios",
  },
  {
    href: "/#aboutme",
    label: "Sobre nosotros",
  },
  {
    href: "/#contact",
    label: "Contáctanos",
  },
];

export const NavLinkContainer = () => {
  return (
    <Stack direction="row" display={{ base: "none", md: "flex" }} spacing={5}>
      {LINKS.map((link, index) => {
        return <NavLink key={index} href={link.href} label={link.label} />;
      })}
    </Stack>
  );
};
