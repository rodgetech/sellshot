import Image from "next/image";
import { Button, HStack } from "@chakra-ui/react";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <HStack>
        <Button>Click me</Button>
        <Button size="2xl">Click me</Button>
      </HStack>
    </div>
  );
}
