import React from "react";
import { Text, GridItem, Stack, VStack, SimpleGrid, Heading } from "@chakra-ui/react";
import { Section } from "../../../components/section";
import { ProductCard } from "../components";

const PRODUCTS = [
  {
    title: "Cámaras de seguridad",
    description: "Sistemas de circuito cerrado",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_250,h_300,c_fill,f_auto/v1677332163/wabe/wabe_product_camaras.png",
  },
  {
    title: "Sistema de alarmas",
    description: "Sistema sin abono mensual",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_250,h_300,c_fill,f_auto/v1677332124/wabe/wabe_product_alarma.jpg",
  },
  {
    title: "Sistema de alarmas",
    description: "Sistema de alarma + monitoreo",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_250,h_300,c_fill,f_auto/v1677332124/wabe/wabe_product_alarma.jpg",
  },
  {
    title: "Tecnología en seguridad",
    description: "Aplicación móvil",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_250,h_300,c_fill,f_auto/v1677331940/wabe/wabe_product_app.jpg",
  },
];

export const Product = () => {
  const generateTopOffset = (index) => {
    let offset = "0px";

    if (index % 2 === 0) {
      offset = "-30px";
    } else {
      offset = "30px";
    }

    return offset;
  };

  return (
    <Section backgroundIsImage backgroundImage={"https://res.cloudinary.com/blascolucas/image/upload/c_fill,f_auto/v1677331261/wabe/wabe_hero_bg.png"} position="left" backgroundSize="contain">
      <VStack py={4} spacing={4} width="full">
        <Text as="p" textAlign="center" fontSize="sm" fontWeight="bold" color="gray.500">
          Algunos de nuestros productos
        </Text>
        <Heading>Productos</Heading>
        <Stack direction="row" w="100%" spacing={20} pt={8}>
          <SimpleGrid columns={[1, 2, 2, 4, 4]} gap={[4, null, 4]} justifyItems="center" py={10} templateRows="auto" width="100%">
            {PRODUCTS.map((product, index) => (
              <GridItem key={index}>
                <ProductCard description={product.description} url={product.url} title={product.title} topOffset={generateTopOffset(index)} />
              </GridItem>
            ))}
          </SimpleGrid>
        </Stack>
      </VStack>
    </Section>
  );
};
