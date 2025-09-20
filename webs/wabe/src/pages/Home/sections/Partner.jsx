import React from "react";
import { Box, Container, List, ListIcon, ListItem, Stack, Text } from "@chakra-ui/react";
import { Section } from "../../../components/section";

const URL_LOGO_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/w_260,h_150,c_fill,f_auto/v1677331686/wabe/wabe_logo_x28.svg";
const URL_TEAM_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/w_400,c_fill,f_auto/v1677331703/wabe/wabe_partner_equipox28.png";
import { MdCheckCircle } from "react-icons/md";

const SERVICES = ["Cobertura nacional", "Industria Argentina", "Protección 24/7", "Diseño personalizado", "Servicio post venta", "Garantía de 5 años"];

export const Partner = () => {
  return (
    <Section backgroundColor="gray.500" paddingY={10}>
      <Container height="full" maxW="container.xl">
      <Stack direction={{ base: "column", md: "row" }} justifyContent="space-between" alignItems="center" gap="14">
        <Stack flex={1}  spacing={0} alignItems="center">
          <Text as="h3" color="white" fontSize="2xl" fontWeight={400} textAlign="center" maxW="300px">
            Monitoreo a cargo de nuestro socio comercial
          </Text>
          <Box bgImg={`url(${URL_LOGO_IMAGE})`} backgroundSize="contain" backgroundPosition="center" backgroundRepeat="no-repeat" height={150} width={150} />
        </Stack>

        <Box bgImg={`url(${URL_TEAM_IMAGE})`} backgroundSize="contain" backgroundPosition="center" backgroundRepeat="no-repeat" height={250} width={300} />

        <Stack flex={1} alignItems="center">
          <Text as="h5" color="white" fontSize="sm" maxW="200px">
            X-28 Alarmas se apoya en los siguientes pilares:
          </Text>
          <List spacing={2}>
            {SERVICES.map((service) => (
              <ListItem color="white" key={service}>
                <Stack direction="row" alignItems="center" spacing={0}>
                  <ListIcon as={MdCheckCircle} />
                  <Text as="p">{service}</Text>
                </Stack>
              </ListItem>
            ))}
          </List>
        </Stack>
      </Stack>
      </Container>
    </Section>
  );
};
