import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

/**
 * Splits any heading content into words for the scroll reveal, keeping
 * nested elements (such as the serif <Accent>) intact. It runs at render
 * time, so the HTML already contains every word: nothing is hidden from
 * crawlers or no-JS visitors, and React never sees the DOM change.
 *
 * Put it inside an element with the `split-reveal` class. RevealObserver
 * (mounted once in the layout) adds `data-in` when that element scrolls into
 * view, and globals.css staggers the words up out of their masks.
 */
export default function RevealText({ children }: { children: ReactNode }) {
  const counter = { i: 0 };
  return <>{split(children, counter)}</>;
}

function split(node: ReactNode, counter: { i: number }): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, index) => {
      if (part === "") return null;
      if (/^\s+$/.test(part)) return <Fragment key={index}> </Fragment>;
      const i = counter.i++;
      return (
        <span key={index} className="split-word">
          <span style={{ "--i": i } as CSSProperties}>{part}</span>
        </span>
      );
    });
  }

  if (typeof node === "number") return split(String(node), counter);

  if (Array.isArray(node)) {
    return Children.map(node, (child) => split(child, counter));
  }

  if (isValidElement(node)) {
    const element = node as ReactElement<{ children?: ReactNode }>;
    if (element.props.children === undefined) return element;
    return cloneElement(element, undefined, split(element.props.children, counter));
  }

  return node;
}
