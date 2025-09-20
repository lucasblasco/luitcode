import React from "react";

import { Box, Container, Flex, Stack, Icon, Link, Text } from "@chakra-ui/react";
import { FaPhoneAlt } from "react-icons/fa";
import { NavLinkContainer } from "./NavLinkContainer";
import { Logo } from "./Logo";

export const Navbar = () => {
  return (
    <Box as="nav" bg={"white"} boxShadow="xl" height={20} position={"sticky"} top={0} width="full" zIndex={"modal"}>
      <Container height="full" maxW="container.xl">
        <Flex justifyContent="space-between" height="full" alignItems="center">
          <Stack direction="row" alignItems="center" justifyContent="space-between" w="100%">
            <Logo height={20} width={40} />

            <Stack direction="row" justifySelf="center">
              <Link href={`tel:+${import.meta.env.VITE_CLIENT_PHONE}`} fontSize={{ base: "small", lg: "medium" }}>
                <Stack spacing={0} alignItems="center">
                  <Stack direction="row" alignItems="center">
                    <Icon _hover={{ cursor: "pointer" }} as={FaPhoneAlt} h={3} w={3} />
                    <Text as="span" fontSize="xs">
                      Llámanos ahora
                    </Text>
                  </Stack>
                  <Text as="span" fontSize="sm">
                    {import.meta.env.VITE_CLIENT_PHONE_VIEW}
                  </Text>
                </Stack>
              </Link>
            </Stack>
            <NavLinkContainer />
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
};
