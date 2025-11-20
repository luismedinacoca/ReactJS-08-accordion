import { useState } from "react";

const AccordionItem = ({ num, title, children, currOpen, onOpen }) => {
  //const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === currOpen;
  const handleTaggle = () => {
    //setIsOpen((isOpen) => !isOpen);
    //onOpen(num);
    onOpen(isOpen ? null : num);
  }
  return (
    <div className={`item ${isOpen ? "open" : ""} `} onClick={handleTaggle}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{children}</div>}
    </div>
  );
};

export default AccordionItem;
