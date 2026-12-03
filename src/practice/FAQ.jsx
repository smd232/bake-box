import "./FAQ.css";
import { useState } from "react";

// Step 1: array of four objects
const faqs = [
  {
    id: 1,
    question: "Do you deliver?",
    answer: "Yes! We deliver within the city every day from 10 am to 6 pm.",
  },
  {
    id: 2,
    question: "Are your cakes made fresh?",
    answer: "Everything is baked fresh each morning, never frozen.",
  },
  {
    id: 3,
    question: "Can I order for a party?",
    answer: "Yes. Please order at least two days ahead for large orders.",
  },
  {
    id: 4,
    question: "Do you have eggless options?",
    answer: "Yes, our brownies and cookies can be made eggless on request.",
  },
];

// Step 2: each FAQItem has its own state
function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    // Bonus: extra class when open
    <div className={open ? "card open" : "card"}>
      {/* Step 3: + or -, then the question; click flips open */}
      <button onClick={() => setOpen(!open)}>
        {open ? "-" : "+"} {question}
      </button>

      {/* Step 4: show answer only when open */}
      {open && <p>{answer}</p>}
    </div>
  );
}

// Step 5: map with a proper key
function FAQ() {
  return (
    <div>
      <h2>FAQ</h2>
      {faqs.map((item) => (
        <FAQItem key={item.id} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}

export default FAQ;