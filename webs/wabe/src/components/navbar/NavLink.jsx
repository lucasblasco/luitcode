import React from "react";
import { Link, Text } from "@chakra-ui/react";

export const NavLink = ({ href, label }) => {
  return (
    <Text as="span" cursor="pointer" color="blue.500" fontWeight={600} fontSize={{ md: "sm", lg: "md" }} _hover={{ color: "blue.700" }} wrap="nowrap" width="fit-content">
      <Link href={href}>{label}</Link>
    </Text>
  );
};
