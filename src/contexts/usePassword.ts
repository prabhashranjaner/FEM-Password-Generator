import { createContext, useContext } from "react";
import type { ContextType } from "./type";

export const PasswordContext = createContext<ContextType | null>(null);

export default function usePassword() {
  const cxt = useContext(PasswordContext);

  if (!cxt) throw new Error("Context called out of Provider");

  return cxt;
}
