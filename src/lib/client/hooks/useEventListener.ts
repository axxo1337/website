import { useEffect, useRef, type RefObject } from "react";

//
// [SECTION] Functions
//

/**
 * `useEventListener` is a custom React hook that adds an event listener to a specified element.
 * It simplifies the process of handling events by managing the event listener and callback function.
 *
 * @param eventType - The type of event to listen for.
 * @param callback - The function to execute when the event occurs.
 * @param element - The element to add the event listener to. Default is the window.
 */
export function useEventListener<E extends Event = Event>(
  eventType: string,
  callback: EventHandler<E>,
  element?: EventTarget | RefObject<EventTarget | null> | null,
) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const defaultTarget = typeof window !== "undefined" ? window : null;
    const resolvedElement = element === undefined ? defaultTarget : element;
    const targetElement =
      resolvedElement && "current" in resolvedElement
        ? resolvedElement.current
        : resolvedElement;
    if (!targetElement) return;

    const handler = (e: Event) => callbackRef.current(e as E);
    targetElement.addEventListener(eventType, handler);

    return () => targetElement.removeEventListener(eventType, handler);
  }, [eventType, element]);
}

//
// [SECTION] Types
//

export type EventHandler<E extends Event = Event> = (event: E) => void;
