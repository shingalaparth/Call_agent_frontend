import { createContext, useContext } from "react";

export const FileAttachContext = createContext(null);
export const useFileAttachContext = () => useContext(FileAttachContext);
