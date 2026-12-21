import * as M from "motion/react-m";

const EASE = [0.22, 1, 0.36, 1];

// Aparece al entrar en pantalla. `from` indica de dónde llega; `delay` escalona a los hermanos.
export default function Reveal({ as = "div", from = "bottom", delay = 0, children, ...props }) {
  const Tag = M[as];
  const start = { bottom: { y: 48 }, left: { x: -56 }, right: { x: 56 }, zoom: { scale: 0.9, y: 30 } }[from];
  return (
    <Tag
      initial={{ opacity: 0, filter: "blur(8px)", ...start }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}
