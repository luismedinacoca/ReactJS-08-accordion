import { useState } from "react";
import AccordionItem from "./AccordionItem";

const Accordion = ({ data }) => {
  const [currOpen, setCurrOpen] = useState(null);
  return (
    <div className="accordion">
      {data.map((item, index) => (
        <AccordionItem
          key={item.title}
          num={index}
          title={item.title}
          currOpen={currOpen}
          onOpen={setCurrOpen}
        >
          {item.text}
        </AccordionItem>
      ))}

      <AccordionItem
        currOpen={currOpen}
        onOpen={setCurrOpen}
        title="Testing outside"
        num={22}
        key="test-001"
      >
        <p>Allows React developers to:</p>
        <ul>
          <li>Break up UI into components</li>
          <li>Make components reusable</li>
          <li>Place state efficiently</li>
        </ul>
      </AccordionItem>
    </div>
  );
};

export default Accordion;
