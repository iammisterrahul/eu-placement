import Image from "next/image";
import Button from "./ui/Button";

const Navbar = () => {
  const NavItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Cooperation", link: "/cooperation" },
    { name: "Work", link: "/work" },
    { name: "Services", link: "/services" },
    { name: "Contact Us", link: "/contact" },
  ];

  return (
    <div className="w-full container mx-auto">
      <div className="px-auto w-full flex flex-row items-center justify-between py-3 gap-10">
        <Image
          src="/logo.png"
          alt="logo"
          className="w-50 h-17.25 aspect-[200 /69]"
          width={120}
          height={40}
        />
        <div>
          <ul className="flex flex-row items-center gap-10 text-foreground font-medium">
            {NavItems.map((item, index) => (
              <li key={index} className="hover:text-primary cursor-pointer">
                <a href={item.link} className="text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-row items-center gap-2">
          <Image src="/images/call.svg" alt="call" width={24} height={24} />
          <Image src="/images/mail.svg" alt="mail" width={24} height={24} />
          <Button variant="solid">Candidate</Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
