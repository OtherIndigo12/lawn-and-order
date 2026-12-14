import React from 'react'

interface AboutLayoutProps {
    children : React.ReactNode;
}


const AboutLayout = ({children}: AboutLayoutProps) => {
  return (
    <main className="p-8">
        {children}
    </main>
  )
}

export default AboutLayout
