import { IoIosMenu, IoIosNotificationsOutline } from "react-icons/io";
import { MdOutlineSpeakerNotes } from "react-icons/md";
import React from "react";
import { useGlobalContext } from "../global/GlobalState";
import type { iProps } from "../interfaces";


export const MenuSide: React.FC<iProps> = ({user, isLoading}) => {
  const { dispatch, state } = useGlobalContext();

  const chnageToggle = () => {
    dispatch({ type: "TOGGLE", payload: !state.isToggle });
    dispatch({ type: "TOGGLE_APP", payload: false });
  };
  return (
    <div className="flex gap-5 items-center">
      <IoIosNotificationsOutline size={24} />
      <MdOutlineSpeakerNotes size={24} />

      <div
        className="bg-[#EFF1F6] rounded-full flex items-center gap-2 h-[40px] text-gray-700 p-1 cursor-pointer"
        onClick={chnageToggle}
      >
        <div
          className={`rounded-full text-white text-[16px]  flex justify-center items-center h-[35px] w-[35px] font-medium ${
            !isLoading
              ? "bg-gradient-to-tl from-[#131316] to-[#5C6670]"
              : "bg-gray-400 animate-pulse"
          }`}
        >
          {user?.first_name?.charAt(0)}
          {user?.last_name?.charAt(0)}
        </div>
        <IoIosMenu size={24} />
      </div>
    </div>
  );
};
