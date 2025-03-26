'use client'
import React from "react";
import { WrapperContent } from "./WrapperContent";
import { FaBell } from "react-icons/fa6";
import { CardHeaderUser } from "../user/CardHeaderUser";
import { motion } from "framer-motion";
import { Me } from "@/interfaces/MyInfoInterface";
import Logos from "@/assets/logos.png"

export const Header = ({ me }: { me: Me }) => {

  return (
    <motion.header
      layout
      className="h-[80px] bg-gradient-to-b from-red-500 to-red-700 z-20"
    >
      <WrapperContent className="flex justify-between items-center py-6 h-full">
        <div className="w-fit flex items-center">
          <img src={Logos.src} width={10} height={10} className="w-24"/>
        </div>
        <div className="font-bold font-logosperu text-3xl text-white-main">
          <h1>Sistema de Inventario</h1>
        </div>
        <div className="w-fit flex items-center gap-8">
          <CardHeaderUser me={me} />
        </div>
      </WrapperContent>
    </motion.header>
  );
};
