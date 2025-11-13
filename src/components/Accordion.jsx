import AccordionItem from "./AccordionItem";

const Accordion = ({ data }) => {
  return (
    <div className="accordion">
      {data.map((item, index) => (
        <AccordionItem key={item.title} num={index} title={item.title} text={item.text} />
      ))}
    </div>
  );
};

export default Accordion;
