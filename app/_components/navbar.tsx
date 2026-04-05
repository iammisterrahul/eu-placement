"use client"
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "./ui/Button";


const Navbar = () => {
  const NavItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Cooperation", link: "/cooperation" },
    { name: "Work", link: "/work" },
    { name: "Job Openings", link: "/jobs" },
    { name: "Contact Us", link: "/contact" },
  ];
  const [showMenu, setShowMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname();
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isLoggedIn = status === "authenticated" && session?.user;
  const role = session?.user?.role;

  const getDashboardLabel = () => {
    if (!isLoggedIn) return "Candidate";
    if (role === "admin") return "Admin";
    if (role === "recruiter") return "Recruiter";
    return "Dashboard";
  };

  const getDashboardHref = () => {
    if (!isLoggedIn) return "/auth/signin";
    return "/dashboard";
  };

  return (
    // <div className="fixed lg:block w-full">
    <div className={`fixed lg:block w-full z-100 ${scrolled ? 'bg-foreground shadow-md' : 'bg-transparent'}`}>
      <div className="w-full container mx-auto px-4">
        <div className="lg:px-auto w-full flex flex-row items-center justify-between py-3 gap-10">
          <Image
            src="/images/Logo.png"
            alt="logo"
            className="w-39 md:w-45 lg:w-50 h-12 md:h-14 lg:h-17.25 aspect-[200 /69] px-4 lg:px-0"
            width={120}
            height={40}
          />
          <div>
            <ul className="hidden lg:flex flex-row items-center gap-1.5 xl:gap-10 text-foreground font-medium">
              {NavItems.map((item, index) => (
                <li key={index} className="hover:text-primary cursor-pointer">
                  <Link href={item.link} className={`text-[14px] xl:text-base hover:text-primary duration-300 ease-in ${pathname === item.link ? 'text-primary' : 'text-white'}`}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className=" hidden lg:flex flex-row items-center gap-2">
            <Link href='tel:+447476686073'>
              <Image src="/images/call.svg" alt="call" width={24} height={24} />
            </Link>
            <Link href="mailto:info@euplacement.com">
              <Image src="/images/mail.svg" alt="mail" width={24} height={24} />
            </Link>
            <Button variant="solid" className="ml-3" as={Link} href={getDashboardHref()}>{getDashboardLabel()}</Button>
          </div>

          <Image src={"/images/mob-menu.png"} alt="mob-menu" width={60} height={60} className="md:w-25 md:h-25 lg:hidden" onClick={() => setShowMenu(true)} />

        </div>
      </div>
      {showMenu &&
        <div className="w-full h-screen absolute top-0 bg-foreground">
          <Link href="" onClick={() => setShowMenu(false)} className="absolute top-6 text-white right-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 24C5.38294 24 0 18.6171 0 12C0 5.38294 5.38294 0 12 0C18.6171 0 24 5.38294 24 12C24 18.6171 18.6171 24 12 24ZM12 1.5C6.21002 1.5 1.5 6.21002 1.5 12C1.5 17.79 6.21002 22.5 12 22.5C17.79 22.5 22.5 17.79 22.5 12C22.5 6.21002 17.79 1.5 12 1.5Z" fill="#FFFFFF" />
              <path d="M8.28809 16.4619C8.09601 16.4619 7.90393 16.389 7.758 16.242C7.46503 15.949 7.46503 15.4741 7.758 15.1811L15.1829 7.75598C15.4761 7.46301 15.951 7.46301 16.244 7.75598C16.537 8.04895 16.537 8.52393 16.244 8.81708L8.81891 16.242C8.67096 16.389 8.47906 16.4619 8.28809 16.4619Z" fill="#FFFFFF" />
              <path d="M15.7119 16.4619C15.52 16.4619 15.3279 16.389 15.182 16.242L7.75708 8.81799C7.46393 8.52502 7.46393 8.05005 7.75708 7.75708C8.05005 7.46393 8.52502 7.46393 8.81799 7.75708L16.2429 15.182C16.5361 15.475 16.5361 15.95 16.2429 16.2429C16.0961 16.389 15.904 16.4619 15.7119 16.4619Z" fill="#FFFFFF" />
            </svg>
          </Link>
          <ul className="flex flex-col h-full items-center justify-center gap-4 md:gap-7">
            {NavItems.map((item, index) => (
              <li key={index} className="hover:text-primary cursor-pointer">
                <Link href={item.link} onClick={() => setShowMenu(false)} className={`text-[14px] md:text-[24px] leading-0.5 font-normal ${pathname === item.link ? 'text-primary' : 'text-white'}`}>
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Button variant="solid" as={Link} href={getDashboardHref()} onClick={() => setShowMenu(false)}>{getDashboardLabel()}</Button>
            </li>
          </ul>
        </div>}
    </div>
  );
};

export default Navbar;
