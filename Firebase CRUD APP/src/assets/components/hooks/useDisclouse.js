import React from "react";
import { useState } from "react";

const useDisclouse = () => {
  const [isOpen, setIsOpen] = useState(false);

  const onOpen = () => {
    setIsOpen(true);
    // console.log(isOpen);
  };

  const onClose = () => {
    setIsOpen(false);
    // console.log(isOpen);
  };
  return { onClose, onOpen, isOpen };
};

export default useDisclouse;
