import React from "react";

import { Tabs, TabList, TabPanels, TabPanel, useBreakpointValue } from "@chakra-ui/react";
import { CustomTab } from "./CustomTab";
import { ServiceDescription } from "../ServiceDescription";

const SERVICES = [
  {
    title: "Hogares",
    description:
      "Sabemos que la seguridad y la tranquilidad de tu familia es lo más importante para vos. Por eso, te ofrecemos la última tecnología en protección y la posibilidad de diseñar un sistema de seguridad que se ajuste a tus necesidades.",
    footer: "¡Brindale a tu familia la seguridad que se merece!",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_450,h_300,c_fill,f_auto/v1677331001/wabe/wabe_service_hogar.jpg",
    icon: "home",
  },
  {
    title: "Comercios y empresas",
    description:
      "Reconocemos el esfuerzo y sacrificio que pones día tras día en tu comercio. Por este motivo, entendemos la importancia que tiene mantenerlo protegido. Contamos con la experiencia necesaria para encontrar la solución que mejor se adapte a tu comercio.",
    footer: "¡Protegé tu comercio!",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_450,h_300,c_fill,f_auto/v1677329676/wabe/wabe_comercio.jpg",
    icon: "store",
  },
  {
    title: "Industrias y zonas rurales",
    description:
      "Contamos con dispositivos especializados para preservar la seguridad de tus colaboradores e industria. Nuestros servicios se adaptan a pequeñas, medianas y grandes industrias. Los distintos productos como, sensores de movimiento, detectores de humo, escucha del ambiente, apertura de puertas/ventanas, barreras infrarrojas, control de accesos, entre otros, pueden ayudarte a reducir los riesgos y aumentar la tranquilidad dentro de tu negocio.",
    footer: "¡No corras riesgos dentro de tu industria!",
    url: "https://res.cloudinary.com/blascolucas/image/upload/w_450,h_300,c_fill,f_auto/v1677331004/wabe/wabe_service_industry.jpg",
    icon: "industry",
  },
];

export const CustomTabPanel = () => {
  return (
    <Tabs orientation={useBreakpointValue({ xs: "horizontal", md: "vertical" })} variant="soft-rounded" colorScheme="transparent" ml={18}>
      <TabList display="flex" justifyContent="center" gap={5}>
        {SERVICES.map((item) => (
          <CustomTab key={item.title} icon={item.icon} />
        ))}
      </TabList>
      <TabPanels p={{ base: 0, md: 10 }}>
        {SERVICES.map((item) => (
          <TabPanel key={item.title} p={{ base: 1, md: 5 }}>
            <ServiceDescription {...item} />
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};
