"use client"
import Image from "next/image";
import Button from "./ui/Button";
import { useEffect, useState } from "react";
import Link from "next/link";


const Navbar = () => {
  const NavItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Cooperation", link: "/cooperation" },
    { name: "Work", link: "/work" },
    { name: "Services", link: "/services" },
    { name: "Contact Us", link: "/contact" },
  ];
  const [showMenu, setShowMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    // <div className="fixed lg:block w-full">
     <div className={`fixed lg:block w-full z-100 ${scrolled ?'bg-foreground shadow-md':'bg-transparent'}`}>
      <div className="w-full container mx-auto px-4">
        <div className="lg:px-auto w-full flex flex-row items-center justify-between py-3 gap-10">
          <Image
            src="/logo.png"
            alt="logo"
            className="w-39 md:w-45 lg:w-50 h-12 md:h-14 lg:h-17.25 aspect-[200 /69] px-4 lg:px-0"
            width={120}
            height={40}
          />
          <div>
            <ul className="hidden lg:flex flex-row items-center gap-1.5 xl:gap-10 text-foreground font-medium">
              {NavItems.map((item, index) => (
                <li key={index} className="hover:text-primary cursor-pointer">
                  <a href={item.link} className="text-white text-[14px] xl:text-base hover:text-primary duration-300 ease-in">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className=" hidden lg:flex flex-row items-center gap-2">
            <Link href='tel:'>
              <Image src="/images/call.svg" alt="call" width={24} height={24} />
            </Link>
            <Link href="mailto:">
            <Image src="/images/mail.svg" alt="mail" width={24} height={24} />
            </Link>
            <Button variant="solid" className="ml-3">Candidate</Button>
          </div>

          <Image src={"/images/mob-menu.png"} alt="mob-menu" width={60} height={60} className="md:w-25 md:h-25 lg:hidden" onClick={() => setShowMenu(true)} />

        </div>
      </div>
      {showMenu &&
        <div className="w-full h-screen absolute top-0 bg-foreground">
          <a href="" onClick={() => setShowMenu(false)} className="absolute top-6 text-white right-6">close</a>
          <ul className="flex flex-col h-full items-center justify-center gap-4 md:gap-7">
            {NavItems.map((item, index) => (
              <li key={index} className="hover:text-primary cursor-pointer">
                <a href={item.link} className="text-white text-[14px] md:text-[24px] leading-0.5 font-normal">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>}
    </div>
  );
};

export default Navbar;
