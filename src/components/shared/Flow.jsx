import { Fragment } from "react";

// Diagrama de flujo simple: cada paso es un nodo; un array son piezas en paralelo.
export default function Flow({ steps }) {
  return (
    <ol className="flow">
      {steps.map((step, i) => (
        <Fragment key={i}>
          {i > 0 && <li className="flow-arrow" aria-hidden="true">→</li>}
          <li className="flow-step">
            {[].concat(step).map((node, j) => (
              <span key={j} className="flow-node">{node}</span>
            ))}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
