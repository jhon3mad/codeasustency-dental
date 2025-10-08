import { SignInButton, SignUpButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'

const Header = () => {
  return (
    <nav className='fixed top-0 right-0 left-0 z-50 px-6 py-2 border-b border-border/50 bg-background/80 h-16 backdrop-blur-md'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>
            <Link href='/' className='flex items-center gap-2'><Image src={'/logo.png'} alt='Image' width={32} height={32} className='w-11' />
            <span className='font-semibold text-lg'>Dentist</span></Link>
            <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-muted-foreground hover:text-foreground">
            How it Works
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground">
            Pricing
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground">
            About
          </a>
        </div>
            <div className='flex items-center gap-3'>
                <SignInButton mode='modal'>
                    <Button>Login</Button>
                </SignInButton>
                <SignUpButton mode='modal'>
                    <Button>Registrarse</Button>
                </SignUpButton>
            </div>
        </div>
    </nav>
  )
}

export default Header