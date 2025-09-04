"use client";
import React, { useContext, useEffect, useState } from "react";
import { RiCustomerService2Fill } from "react-icons/ri";
import { AiOutlineProduct } from "react-icons/ai";
import { MdOutlinePayments } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import { RiLogoutCircleLine } from "react-icons/ri";
import { MdOutlineSupportAgent } from "react-icons/md";
import Link from "next/link";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { RiBloggerLine } from "react-icons/ri";
import UserAuthContext from "@/app/context/userAuthContext";
import { usePathname } from "next/navigation";
import { LiaWpforms } from "react-icons/lia";
import Image from "next/image";
const Sidebar = () => {
  const pathName = usePathname();
  const { logoutUser } = useContext(UserAuthContext)!;
  const [active, setActive] = useState(true);
  const [activePage, setActivePage] = useState(pathName);

  const sidebarLinks = [
    {
      href: "/admin/enquiry",
      label: "Enquiry",
      icon: <MdOutlineSupportAgent />,
    },
    {
      href: "/admin/users",
      label: "Customers",
      icon: <RiCustomerService2Fill />,
    },
    {
      href: "/admin/products",
      label: "Products",
      icon: <AiOutlineProduct />,
    },
    {
      href: "/admin/orders",
      label: "Orders",
      icon: <MdOutlineShoppingCart />,
    },
    {
      href: "/admin/payments",
      label: "Payments",
      icon: <MdOutlinePayments />,
    },
    
    {
      href: "/admin/proforma",
      label: "Proforma",
      icon: <LiaWpforms />,
    },
    {
      href: "/admin/blog",
      label: "Blog",
      icon: <RiBloggerLine />,
    },
  ];

  useEffect(() => {
    setActivePage(pathName);
  }, [pathName]);

  useEffect(() => {
    const handleResize = () => {
      if (window.outerWidth < 810) {
        setActive(false);
      } else {
        setActive(true);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {active ? (
        <div className="h-full w-[15%] min-w-[250px] relative flex flex-col  !transition-all duration-500 ease-in-out primary">
          <div className=" w-full h-[70px] border-b-1 border-gray-500 text-left gap-1 py-4 fortext/80 text-[18px] font-black flex items-center overflow-hidden justify-between px-4 ">
            
            <span className="flex items-center  whitespace-nowrap flex-1 h-fit ">
              <Image
                // src="/Logo.png"
                src={`${process.env.NEXT_PUBLIC_CDNURL}${"LOGO.png"}` || ""}
                alt="Logo"
                height={300}
                width={300}
                className="h-[95%] w-[90%]"
              ></Image>
            </span>
            <span
              className="fortext w-[10%] text-[22px]"
              onClick={() => setActive(false)}
            >
              <TbLayoutSidebarLeftCollapseFilled />
            </span>
          </div>

          <div className="px-3 pb-3 flex justify-between flex-col flex-1">
            <div className="cursor-pointer w-full py-3 m-0  flex flex-col gap-2">
              {sidebarLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-3 ${
                    activePage === item.href
                      ? "forbtn"
                      : "fortext"
                  } w-full flex items-center px-4 rounded-lg transition-all duration-500 ease-in-out hover:shadow-lg hover:bg-[#454545] gap-3 text-[16px] group`}
                  title={item.label}
                >
                  <span
                    className={`${
                      activePage === item.href ? "fortext" : " fortext"
                    } transition-all duration-500 ease-in-out group-hover:fortext text-[22px]`}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              ))}
            </div>

            <div
              onClick={logoutUser}
              className="py-2 w-full cursor-pointer rounded-lg forbtn font-bold text-center flex gap-2 items-center justify-center "
            >
              <RiLogoutCircleLine /> Logout
            </div>
          </div>
        </div>
      ) : (
        <div className="h-full w-[60px] min-w-[60px] flex flex-col  !transition-all duration-500 ease-in-out relative primary">
          <div
            onClick={() => setActive(true)}
            className="h-[70px] w-full fortext  border-b-2  text-center  text-[25px] font-black flex items-center justify-center "
          >
            <TbLayoutSidebarLeftExpandFilled />{" "}
          </div>
          <div className="flex-1 w-full py-3 m-0   flex flex-col gap-2 ">
             {sidebarLinks.map((item,index) => (
            <Link
            key={index}
              href={item.href}
              className={`py-3  w-[90%] mx-auto flex items-center justify-center rounded-lg hover:shadow-lg hover:bg-[#35736E] hover:fortext ${
                activePage ===item.href
                  ? "forbtn "
                  : "fortext"
              }  gap-3 text-[16px] group`}
              title={item.label}
            >
              {" "}
              <span
                className={`group-hover:fortext  ${
                  activePage === item.href
                    ? "fortext "
                    : "fortext"
                }  text-[22px]`}
              >
                {item.icon}
              </span>{" "}
            </Link>
             ))}
            
          </div>
          <div
            onClick={logoutUser}
            className="py-2 w-[90%] cursor-pointer mx-auto rounded-lg forbtn  font-bold flex items-center justify-center text-center "
            title="Logout"
          >
            <RiLogoutCircleLine></RiLogoutCircleLine>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
