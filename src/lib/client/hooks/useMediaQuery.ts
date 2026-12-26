import { useCallback, useSyncExternalStore } from "react";

//
// [SECTION] Functions
//

/**
 * `useMediaQuery` is a custom React hook that checks if a media query matches the current window.
 *
 * @param mediaQuery - The media query string to check.
 * @returns The boolean state indicating if the media query matches the current window.
 */
export function useMediaQuery(mediaQuery: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const list = window.matchMedia(mediaQuery);
      list.addEventListener("change", onStoreChange);
      return () => list.removeEventListener("change", onStoreChange);
    },
    [mediaQuery],
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(mediaQuery).matches,
    [mediaQuery],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
