import { useReducer, type PropsWithChildren } from "react";
import { PasswordContext } from "./usePassword";
import reducer, { initialState } from "./reducer";

export default function ContextProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <PasswordContext.Provider value={{ state, dispatch }}>
      {children}
    </PasswordContext.Provider>
  );
}
