import Image from "next/image";
import {Button} from "@/components/ui/button";
import QuoteBox from "@/components/quotebox";


export default function Home() {
  return (
    <main className="p-8">
      <h1 className="tex-3xl font-bold">Lawn and Order</h1>
      <QuoteBox/>
      <Button>Book a mow</Button>
    </main>
  );
}
