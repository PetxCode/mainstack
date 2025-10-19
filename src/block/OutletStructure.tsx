import React from "react"
import { Outlet, } from "react-router-dom"
import Header from "../common/Header"
import prod1 from "../assets/prod1.png";
import prod2 from "../assets/prod2.png";
import prod3 from "../assets/prod3.png";
import prod4 from "../assets/prod4.png";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../components/ui/tooltip";

const OutletStructure: React.FC = () => {
   const mainNav = [
     {
       id: 1,
       icon: prod4,
       title: "Link in Bio"
     },
     {
       id: 2,
       icon: prod1,
        title: "Store"
     },
     {
       id: 3,
       icon: prod2,
title: "Media Kit"
     },
     {
       id: 4, 
       icon: prod3,
        title: "Invoicing"
     },
     
   ];
    return (
      <main>
        <Header />
        <div className="w-full flex justify-center ">
          <div className="relative h-[500px]">
            <div className="fixed left-5 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center min-h-[100px] w-12 rounded-full shadow-lg">
              {mainNav.map((item) => (
                <div
                  key={item.id * Math.random()}
                  className="mb-6 cursor-pointer"
                >
                  <Tooltip>
                    <TooltipTrigger>
                      <img
                        src={item.icon}
                        alt="icon"
                        className="h-7 grayscale hover:grayscale-0 "
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item?.title}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </div>
          
          <div className="w-[85%]">
            <Outlet />
          </div>
        </div>
      </main>
    );
}


export default OutletStructure