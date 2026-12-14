"use client";


import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { Input } from './ui/input';
import { Button } from './ui/button';

const QuoteBox = () => {

    //This is whats typed into the box
    const [address, setAddress] = useState("");

    const router = useRouter();

    const handleQuote = (): void => {
        if(address === "") {
            return;
        }

        router.push("/pages/services")
    }

  return (
    <div className="mb-6 flex max-w-md gap-2">

        <Input
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        placeholder="Enter Street Address"
        />
        <Button></Button>
    </div>
  )
}

export default QuoteBox