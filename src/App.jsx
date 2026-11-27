import { useEffect, useState } from "react";
import { wedding } from "./data/wedding";
import Invitation from "./components/Invitation";
import OpenGate from "./components/OpenGate";

const links = [
  ["ceremonies", "Ceremonies"],
  ["attire", "Attire"],
  ["mantapa", "Mantapa"],
];

export default function App() {
  const [gate, setGate] = useState(false);

  useEffect(() => {
    document.title = "Ankitha & Subramanya · Wedding Invitation";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        "Wedding of Ankitha H. N. and Subramanya Prasad K. at Sri Venkatadri Kalyana Mantapa, Bengaluru, 23 and 24 January 2027."
      );
    }
    const id = window.location.hash.replace("#", "");
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <OpenGate open={gate} onOpen={setGate} />
      <a className="skip" href="#invitation">
        Skip to the invitation
      </a>
      <header className="site-header">
        <a className="brand" href="#invitation">
          {wedding.bride.first} <span>&</span> {wedding.groom.first}
        </a>
        <nav aria-label="Invitation">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Invitation />
      </main>
    </>
  );
}
