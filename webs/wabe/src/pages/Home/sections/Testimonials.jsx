import React from "react";
import { Text, SimpleGrid, VStack, Heading } from "@chakra-ui/react";
import { Section } from "../../../components/section";
import { TestimonialCard } from "../components";

const TESTIMONIALS = [
  {
    name: "Mario Rodriguez",
    position: "Jefe de producción",
    company: "Molinos Río de la Plata",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pharetra, odio vitae consequat ullamcorper, lorem urna pharetra neque, id pellentesque justo diam sit amet lectus.",
    avatar:
      "https://images.unsplash.com/photo-1645830166230-187caf791b90?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTF8fGhvbWJyZSUyMGF2YXRhcnxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    name: "María Rosa Alvarez",
    position: "Dueña",
    company: 'Perfumería "La Nona"',
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pharetra, odio vitae consequat ullamcorper, lorem urna pharetra neque, id pellentesque justo diam sit amet lectus.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8aG9tYnJlJTIwYXZhdGFyfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    name: "Viviana López",
    position: "Madre",
    company: "Casa particular",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pharetra, odio vitae consequat ullamcorper, lorem urna pharetra neque, id pellentesque justo diam sit amet lectus.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
];

export const Testimonials = () => {
  return (
    <Section backgroundColor="gray.50">
      <VStack py={4} spacing={4} width="full">
        <Text as="p" textAlign="center" fontSize="sm" fontWeight="bold" color="blackAlpha.700">
          Lo que dicen nuestros clientes
        </Text>
        <Heading>Testimonios</Heading>
        <SimpleGrid spacing={10} pt={8} columns={[1, 1, 2, 3, 3]} justifyItems="center" py={10} templateRows="auto" width="100%">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </SimpleGrid>
      </VStack>
    </Section>
  );
};
