import React from "react";
import { Heading, GridItem, Stack, Box, SimpleGrid } from "@chakra-ui/react";

import { Section } from "../../../components/section";
import { CustomTabPanel, ServiceCard } from "../components";

const CARDS = [
  {
    title: 1,
    description: "Soporte técnico las 24hs",
    icon: "customerService",
  },
  {
    title: 2,
    description: "Asesoramiento personalizado",
    icon: "shield",
  },
  {
    title: 3,
    description: "Instalación y configuración",
    icon: "houseCamera",
  },
  {
    title: 4,
    description: "Alarmas a medida",
    icon: "alarm",
  },
];

export const Service = () => {
  return (
    <Section id="services">
      <Stack justifyContent="space-between" pl={{ base: 0, sm: 20 }}>
        <CustomTabPanel />
        <Stack justifyContent="space-between" pl={{ base: 2, sm: 20, "2xl": 0 }}>
          <Heading pt={4} fontSize="3xl">
            Principales servicios
          </Heading>
          <SimpleGrid columns={[1, 1, 2, 2, 4]} gap={[4, null, 4]} justifyItems="center" py={10} templateRows="auto">
            {CARDS.map((card, index) => (
              <GridItem key={index}>
                <ServiceCard description={card.description} icon={card.icon} title={card.title} />
              </GridItem>
            ))}
          </SimpleGrid>
        </Stack>
      </Stack>
    </Section>
  );
};
