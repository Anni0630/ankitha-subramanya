import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { wedding } from "../data/wedding";
import ScratchReveal from "./ScratchReveal";

const ease = [0.7, 0.02, 0.2, 1];
const openArch = "inset(0% 0% 0% 0% round 150px 150px 16px 16px)";
const slitArch = "inset(22% 8% 22% 8% round 120px)";

function Frame({ reduce }) {
  return (
    <svg className="frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <motion.rect
        className="frame-rule"
        x="1.2"
        y="1.2"
        width="97.6"
        height="97.6"
        rx="2.2"
        fill="none"
        stroke="#8d6b32"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0 : 1.7, ease }}
      />
      <rect
        className="frame-light"
        x="1.2"
        y="1.2"
        width="97.6"
        height="97.6"
        rx="2.2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Monogram({ reduce }) {
  return (
    <motion.div
      className="monogram"
      initial={reduce ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 0.8, ease }}
    >
      <img src="/monogram-as.jpg" alt="A and S" />
    </motion.div>
  );
}

function NameLine({ children, delay, reduce, className }) {
  return (
    <motion.span
      className={className}
      initial={reduce ? false : { clipPath: "inset(-40% 100% -45% 0)" }}
      animate={{ clipPath: "inset(-40% 0% -45% 0)" }}
      transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.span>
  );
}

function Ceremony({ item, reduce }) {
  const hidden =
    item.id === "haldi"
      ? { scale: 0.92 }
      : item.id === "reception"
        ? { x: -28 }
        : { y: 16 };
  const shown = { x: 0, y: 0, scale: 1 };

  return (
    <motion.li
      id={item.id}
      className={`ceremony ${item.id}`}
      initial={reduce ? false : hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.55 }}
      transition={
        item.id === "haldi"
          ? { duration: reduce ? 0 : 0.7, ease }
          : { duration: reduce ? 0 : 0.65, ease }
      }
    >
      <h3>{item.name}</h3>
      <p className="when">{item.when}</p>
      <p className="time">{item.time}</p>
      {item.knot ? (
        <motion.div
          className="knot"
          initial={reduce ? false : { scale: 1.28, rotate: -12 }}
          whileInView={{ scale: 1, rotate: -6 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 13 }}
        >
          <p>The knot is tied</p>
          <strong>{item.knot}</strong>
          <p>in the morning</p>
        </motion.div>
      ) : null}
      <p className="note">{item.note}</p>
    </motion.li>
  );
}

function Silk({ tone, title, children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`silk silk-${tone}`}
      initial={reduce ? false : { y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: reduce ? 0 : 0.6, ease }}
    >
      <motion.span
        className="sheen"
        aria-hidden="true"
        initial={{ x: "-130%" }}
        whileInView={reduce ? { x: "-130%" } : { x: "160%" }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: reduce ? 0 : 1.15, delay: reduce ? 0 : 0.2, ease: "easeInOut" }}
      />
      <h3>{title}</h3>
      <p>{children}</p>
    </motion.div>
  );
}

export default function Invitation() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const threadScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.04, 1]);
  const { bride, groom, venue } = wedding;

  return (
    <article className="card" id="invitation">
      <Frame reduce={reduce} />

      <Monogram reduce={reduce} />

      <p className="hosts">{bride.parents}</p>
      <p className="invite-line">
        We cordially invite your esteemed gracious presence, with family and friends,
        on the auspicious occasion of the wedding ceremony of our younger daughter
      </p>

      <h1 className="names">
        <NameLine delay={0.35} reduce={reduce}>
          {bride.first}
        </NameLine>
        <NameLine className="with" delay={0.85} reduce={reduce}>
          with
        </NameLine>
        <NameLine delay={1.05} reduce={reduce}>
          {groom.first}
        </NameLine>
      </h1>

      <p className="home">Son of {groom.parents}</p>

      <ScratchReveal />

      <motion.figure
        className="scene"
        initial={reduce ? false : { clipPath: slitArch }}
        whileInView={{ clipPath: openArch }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduce ? 0 : 1.15, ease }}
      >
        <motion.img
          src="/couple-scene.jpg"
          alt="A bride in a navy and gold lehenga and a groom in a blue sherwani, with a peacock beside them."
          initial={reduce ? false : { scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduce ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.figure>

      <p className="mantapa">{venue.name}</p>
      <p className="home">{venue.address}</p>

      <section className="ceremonies" id="ceremonies">
        <h2>The three ceremonies</h2>
        <div className="ceremony-track" ref={listRef}>
          <span className="thread" aria-hidden="true">
            <motion.span className="thread-fill" style={{ scaleY: threadScale }} />
          </span>
          <ol>
            {wedding.ceremonies.map((item) => (
              <Ceremony key={item.id} item={item} reduce={reduce} />
            ))}
          </ol>
        </div>
      </section>

      <section className="attire" id="attire">
        <h2>Traditional attire</h2>
        <div className="attire-grid">
          <Silk tone="women" title="Women">
            {wedding.attire.women}
          </Silk>
          <Silk tone="men" title="Men">
            {wedding.attire.men}
          </Silk>
        </div>
      </section>

      <motion.section
        className="venue"
        id="mantapa"
        initial={reduce ? false : { y: 20 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: reduce ? 0 : 0.6, ease }}
      >
        <h2>The mantapa</h2>
        <p className="mantapa">{venue.name}</p>
        <p className="home">{venue.address}</p>
        <a className="map" href={venue.maps} target="_blank" rel="noopener noreferrer">
          Open the mantapa in maps
        </a>
      </motion.section>

      <motion.div
        className="peacock-enter"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, ease }}
      >
        <img className="peacock" src="/peacock.jpg" alt="" />
      </motion.div>
    </article>
  );
}
