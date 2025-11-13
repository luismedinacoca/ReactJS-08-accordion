# 🧑🏾‍💻 Section 07

## 📚 Lecture 089: Exercise #01: Accordion Component (v1)

### 1. Create **`Accordion`** component:
```jsx
/******* src/App.jsx *******/
import Accordion from "./components/Accordion";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.",
  },
  {
    title: "How long do I have to return my chair?",
    text: "Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.",
  },
  {
    title: "Do you ship to countries outside the EU?",
    text: "Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!",
  },
];

function App() {
  return (
    <>
      <h1>Accordion App</h1>
      <Accordion data={faqs} />
    </>
  );
}

export default App;
```

```jsx
/******* src/components/Accordion.jsx *******/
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
```

### 2. create **`accordionItems`** component:
```jsx
/******* src/components/AccordionItem.jsx *******/
import { useState } from "react";

const AccordionItem = ({ num, title, text }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className={`item ${isOpen ? "open" : ""} `} onClick={() => setIsOpen(!isOpen)}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{text}</div>}
    </div>
  );
};

export default AccordionItem;
```