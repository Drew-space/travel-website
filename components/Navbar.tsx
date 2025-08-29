"use client";

import { NAV_LINKS } from "@/constants";
import { link } from "fs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Button from "./Button";
import Hamburger from "hamburger-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header>
      <nav className=" flexBetween max-container padding-container relative z-30 py-5  ">
        <Link href="/">
          <Image src="./hilink-logo.svg" alt="logo" width={74} height={29} />
        </Link>

        <ul className="hidden h-full gap-12 lg:flex ">
          {NAV_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.key}
              className=" regualar-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold "
            >
              {link.label}
            </Link>
          ))}
        </ul>
        <div className="lg:flexCenter hidden ">
          <Button
            type="button"
            title="Login"
            icon="./user.svg"
            variant="btn_dark_green"
          />
        </div>
        {/* <Image
        src="./menu.svg"
        alt="menu"
        width={32}
        height={32}
        className="inline-block cursor-pointer lg:hidden "
      /> */}
        <div className="inline-block cursor-pointer lg:hidden  ">
          <Hamburger size={32} rounded onToggle={handleToggle} />
        </div>
      </nav>

      {isOpen && (
        <div className=" flex flex-col  absolute   space-y-2 rounded-b-lg bg-white  z-50 right-0 h-full items-start w-1/2  gap-12 lg:hidden ">
          {NAV_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.key}
              className=" regualar-16 text-gray-50  cursor-pointer pb-1.5 transition-all hover:font-bold  bg-white px-8 "
            >
              {link.label}
            </Link>

            // <a
            //   href={link.href}
            //   key={link.label}
            //   className="hover:text-[#069C54]  "
            // >
            //   {link.label}
            // </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
