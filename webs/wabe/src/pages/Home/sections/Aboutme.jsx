import React from "react";
import { Stack, Text, VStack, Button, Link, Heading, Box } from "@chakra-ui/react";
import { FaInstagram } from "react-icons/fa";
import { Section } from "../../../components/section";

//const URL_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/w_750,c_fill,f_auto/v1677331005/wabe/wabe_about_team.jpg";
const URL_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/ar_9:16,c_crop,h_333,w_750,y_85/v1677331005/wabe/wabe_about_team.jpg";

export const Aboutme = () => {
  return (
    <Section backgroundColor="gray.50" id="aboutme">
      <VStack py={4} spacing={4} width="full">
        <Text as="p" textAlign="center" fontSize="sm" fontWeight="bold" color="gray.500">
          Toda una vida de trabajo volcada al servicio de la comunidad.
        </Text>
        <Heading>Sobre nosotros</Heading>
        <Stack direction={{ base: "column", md: "row" }} w="100%" spacing={20} pt={8}>
          <Stack justifyContent="center">
            <Text maxWidth="640" textAlign="justify">
              <Text as="span" fontSize="md" fontWeight="normal" color="gray.500">
                <Text as="span" fontSize="md" color="blue.300" fontWeight="extrabold">
                  Wabe
                </Text>
                seguridad
              </Text>{" "}
              nace como una empresa pensada y creada en el seno familiar, con el objetivo de progeter a tu familia y a tu negocio con lo último de la tecnología y sistemas de
              seguridad.
            </Text>

            <Text maxWidth="640" textAlign="justify">
              <Text as="span" fontSize="md" color="blue.300" fontWeight="extrabold">
                Wabe
              </Text>{" "}
              es un proyecto que se desprende de <b>Cerrajería Jorge</b> enfocado en ofrecer calidad y experiencia en seguridad electrónica a nuestros clientes.
            </Text>
          </Stack>

          <Box
            position="relative"
            display="inline-block"
            borderRadius={20}
            bgColor="blackAlpha.100"
            backgroundPosition="center"
            backgroundSize="cover"
            w="100%"
            height={300}
            bgImg={`url(${URL_IMAGE})`}
            bgRepeat="no-repeat"
            _after={{
              position: "absolute",
              content: '""',
              bottom: "-1.5rem",
              right: "-1.5rem",
              height: "10rem",
              width: "10rem",
              borderRadius: "3rem",
              zIndex: "-1 !import",
              opacity: "0.3",
              bgImg: "linear-gradient(200deg, rgb(24, 107, 232), rgb(24, 107, 232))",
            }}
          />
        </Stack>

        <Stack direction="row" paddingTop={{ base: 10, md: 50 }}>
          <Link isExternal _hover={{ textDecoration: "none" }} href={import.meta.env.VITE_INSTAGRAM_URL} rel="noreferrer">
            <Button gap={3} size="lg">
              <FaInstagram size={20} />
              Seguinos en Instagram
            </Button>
          </Link>
        </Stack>
      </VStack>
    </Section>
  );
};
