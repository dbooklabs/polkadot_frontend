import { createContext, useContext, useState, ReactNode } from "react";

interface DepositDialogContextType {
  open: boolean;
  setOpen: (state: boolean) => void;
}

const DepositDialogContext = createContext<DepositDialogContextType>({
  open: false,
  setOpen: () => {},
});

export const DepositDialogProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <DepositDialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DepositDialogContext.Provider>
  );
};

export const useDepositDialog = () => useContext(DepositDialogContext);
