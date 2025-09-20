import React from "react";
import { Stack, Text, Heading } from "@chakra-ui/react";

import { Section } from "../../../components/section";
import { QuotationForm } from "../components";

//import background from "https://res.cloudinary.com/blascolucas/image/upload/c_fill,f_auto/v1677331261/wabe/wabe_hero_bg.png";

const URL_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/c_fill,f_auto/v1677331261/wabe/wabe_hero_bg.png";

export const Banner = () => {
  return (
    <Section backgroundIsImage backgroundImage={URL_IMAGE} position="left" backgroundSize="contain" id="banner">
      <Stack direction={{ base: "column", md: "row" }} justifyContent="space-between" spacing={{ base: 10, md: 0 }}>
        <Stack flex={1} spacing={8} justifyContent="center" alignItems="center">
          <Stack spacing={3}>
            <Heading as="h1" size="xl" textTransform="uppercase" fontWeight={700} noOfLines={{ base: 3, xl: 2 }}>
              Tu tranquilidad es nuestra responsabilidad
            </Heading>
            <Text as="h3" fontSize={{ base: "md", md: "xl" }} fontWeight={500}>
              Sistemas de alarmas monitoreadas para tu hogar o empresa
            </Text>
          </Stack>
          <Stack backgroundColor="primary.600" color="white" borderRadius="30" p="4" alignItems="center">
            <Text fontSize={{ base: "md", md: "xl" }} textTransform="uppercase" fontWeight={500}>
              Completá el formulario
            </Text>
            <Stack direction="row" alignItems="center" spacing="0">
              <Stack direction="row" justifyContent="flex-end" alignItems="center" flex={1}>
                <Text fontSize={{ base: "3xl", md: "4xl" }} fontWeight={700} textAlign="center" textTransform="uppercase">
                  35%
                </Text>
                <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight={700} textAlign="center" textTransform="uppercase">
                  off
                </Text>
              </Stack>
              <Text fontSize={{ base: "sm", md: "md" }} flex={1} textAlign="center">
                En el costo de instalación
              </Text>
            </Stack>
          </Stack>
        </Stack>
        <Stack flex={1} alignItems={{ base: "center", md: "flex-end" }}>
          <QuotationForm />
        </Stack>
      </Stack>
    </Section>
  );
};
