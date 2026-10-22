"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react";
import { riffle, type Figure, type HairlineOptions } from "@lucasmarkes/hairline";

export type HairlineProps = HairlineOptions &
  Omit<ComponentPropsWithoutRef<"div">, "children" | keyof HairlineOptions>;
type HairlineComponent = ForwardRefExoticComponent<
  HairlineProps & RefAttributes<HTMLDivElement>
>;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function make(name: string, mount: (element: HTMLElement, options?: HairlineOptions) => Figure): HairlineComponent {
  const Component = forwardRef<HTMLDivElement, HairlineProps>(function Hairline(props, ref) {
    const { intensity, theme, label, onRead, style, ...attrs } = props;
    const accessibleLabel = label ?? props["aria-label"];
    const elementRef = useRef<HTMLDivElement | null>(null);
    const figureRef = useRef<Figure | null>(null);
    const onReadRef = useRef(onRead);
    const setElement = useCallback((node: HTMLDivElement | null) => {
      elementRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    }, [ref]);

    useIsoLayoutEffect(() => {
      onReadRef.current = onRead;
    });

    useIsoLayoutEffect(() => {
      const figure = mount(elementRef.current!, {
        intensity,
        theme,
        label: accessibleLabel,
        onRead: (text) => onReadRef.current?.(text),
      });
      figureRef.current = figure;
      return () => {
        figure.destroy();
        figureRef.current = null;
      };
      // The figure mounts once; option changes are applied through update below.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useIsoLayoutEffect(() => {
      figureRef.current?.update({ intensity, theme, label: accessibleLabel });
    }, [intensity, theme, accessibleLabel]);

    return <div {...attrs} ref={setElement} style={{ aspectRatio: "5 / 4", ...style }} />;
  });

  Component.displayName = name;
  return Component;
}

/** An interactive tray of eight isometric cards, navigable by pointer or arrow keys. */
export const Riffle = make("Riffle", riffle);

export default Riffle;
