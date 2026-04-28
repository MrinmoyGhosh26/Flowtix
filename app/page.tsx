import Image from "next/image";
import { Button } from "@/components/ui/button"
import { UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div> <h2> welcome to flowtix
      </h2>
      <Button variant="outline">login</Button>
      <UserButton />
      </div>
      
  );
}
