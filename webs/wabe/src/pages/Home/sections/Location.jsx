import React, { useState } from "react";
import { Text, VStack, Heading, HStack, Button } from "@chakra-ui/react";
import { Section } from "../../../components/section";
import { Map } from "../components";

const LOCATIONS = [
  {
    id: "Pehuajó",
    address: "Estrada 550, Pehuajó, Provincia de Buenos Aires",
    lat: -35.8156,
    lng: -61.90511,
  },
  {
    id: "Bolívar",
    address: "Santos Plaza 120, San Carlos de Bolivar, Provincia de Buenos Aires",
    lat: -36.23133,
    lng: -61.11898,
  },
];

export const Location = () => {
  const [currentLocation, setcurrentLocation] = useState(LOCATIONS[0]);

  const getColor = (name) => {
    return name === currentLocation.id ? "blue.600" : "blackAlpha.700";
  };

  const changeLocation = (id) => {
    setcurrentLocation(LOCATIONS.filter((loc) => loc.id === id)[0]);
  };

  return (
    <Section>
      <VStack py={4} spacing={4} width="full">
        <Text as="p" textAlign="center" fontSize="sm" fontWeight="bold" color="blackAlpha.700">
          Encontrá nuestras sucursales
        </Text>
        <Heading>Localización</Heading>
        <HStack>
          {LOCATIONS.map((location) => {
            return (
              <Button key={location.id} backgroundColor={getColor(location.id)} onClick={() => changeLocation(location.id)}>
                {location.id}
              </Button>
            );
          })}
        </HStack>
        <Map location={currentLocation} zoomLevel={17} />
      </VStack>
    </Section>
  );
};
