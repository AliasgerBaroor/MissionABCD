import { useCallback, useMemo, useState } from "react";

export type BooleanActions = {
  setTrue: () => void;
  setFalse: () => void;
  toggle: () => void;
  set: (value: boolean) => void;
};

/**
 * Simple boolean toggle hook with an explicit API.
 * - defaultValue defaults to false
 *
 * Usage:
 * const [open, actions] = useBooleanToggle(true);
 * actions.setFalse();
 * actions.toggle();
 */
export function useToggle(defaultValue = false): [boolean, BooleanActions] {
  const [state, setState] = useState<boolean>(!!defaultValue);

  const setTrue = useCallback(() => setState(true), []);
  const setFalse = useCallback(() => setState(false), []);
  const toggle = useCallback(() => setState((s) => !s), []);
  const set = useCallback((v: boolean) => setState(v), []);

  const actions = useMemo(
    () => ({ setTrue, setFalse, toggle, set }),
    [setTrue, setFalse, toggle, set],
  );

  return [state, actions];
}


export default useToggle
