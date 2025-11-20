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

## 📚 Lecture 092: EXERCISE #2: Accordion Component (v2)

### 1. Create a **`handleToggle`** function:
```jsx
/* src/components/AccordionItem.jsx */
import { useState } from "react";
const AccordionItem = ({ num, title, text }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleTaggle = () => {
    setIsOpen((isOpen) => !isOpen);
  }
  return (
    <div className={`item ${isOpen ? "open" : ""} `} onClick={handleTaggle}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{text}</div>}
    </div>
  );
};
export default AccordionItem;
```

### 2. Add **`curOpen`** state in **`Accordion`** component:
```jsx
/* src/components/Accordion.jsx */
import { useState } from "react";  //👈🏽 ✅
import AccordionItem from "./AccordionItem";
const Accordion = ({ data }) => {
  const [currOpen, setCurrOpen] = useState(null);  //👈🏽 ✅
  return (
    <div className="accordion">
      {data.map((item, index) => (
        <AccordionItem
          key={item.title}
          num={index}
          title={item.title}
          text={item.text}
          currOpen={currOpen}  //👈🏽 ✅
          onOpen={setCurrOpen}  //👈🏽 ✅
        />
      ))}
    </div>
  );
};
export default Accordion;
```

### 2. Update the **`AccordionItem`** component:
```jsx
/* src/components/AccordionItem.jsx */
import { useState } from "react";
const AccordionItem = ({ num, title, text, currOpen, onOpen }) => {  //👈🏽 ✅
  //const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === currOpen;  //👈🏽 ✅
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

Go to **`Accordion`** component and change the `null` value by 0, 1 or 2. See what happen on the app

### 3. Update **`handleToggle`**:
```jsx
/* src/components/AccordionItem.jsx */
import { useState } from "react";
const AccordionItem = ({ num, title, text, currOpen, onOpen }) => {
  //const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === currOpen;
  const handleTaggle = () => {
    //setIsOpen((isOpen) => !isOpen);
    onOpen(num);  //👈🏽 ✅
  }
  return (
    <div className={`item ${isOpen ? "open" : ""} `} onClick={handleTaggle}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{text}</div>}
    </div>
  );
};
export default AccordionItem;
```

### 4. Apply Children prop:
```jsx
/* src/components/Accordion.jsx */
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
          {item.text}  //👈🏽 ✅
        </AccordionItem>
      ))}
    </div>
  );
};
export default Accordion;
```

```jsx
/* src/components/AccordionItem.jsx */
import { useState } from "react";
const AccordionItem = ({ num, title, currOpen, onOpen, children }) => {  //👈🏽 ✅
  //const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === currOpen;
  const handleTaggle = () => {
    //setIsOpen((isOpen) => !isOpen);
    onOpen(num);
  }
  return (
    <div className={`item ${isOpen ? "open" : ""} `} onClick={handleTaggle}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{children}</div>}  //👈🏽 ✅
    </div>
  );
};
export default AccordionItem;
```

### 5. Use **`AccordionItem`** outside:
```jsx
/* src/components/Accordion.jsx */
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
      >  //👈🏽 ✅
        <p>Allows React developers to:</p>
        <ul>
          <li>Break up UI into components</li>
          <li>Make components reusable</li>
          <li>Place state efficiently</li>
        </ul>
      </AccordionItem>  //👈🏽 ✅
    </div>
  );
};
export default Accordion;
```

### 6. Enhance handleToggle:
```jsx
/* src/components/AccordionItem.jsx */
import { useState } from "react";
const AccordionItem = ({ num, title, children, currOpen, onOpen }) => {
  //const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === currOpen;
  const handleTaggle = () => {
    //setIsOpen((isOpen) => !isOpen);
    //onOpen(num);
    onOpen(isOpen ? null : num);  //👈🏽 ✅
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
```
