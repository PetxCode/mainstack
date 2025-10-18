import React, { createContext, useContext, useReducer, type ReactNode } from "react";


type State = {
  
  isToggle: boolean;
  isToggleApp: boolean;
  open: boolean;
  dataState: {
    titleData?: string | null;
    selectedTxns?: string[];
    selectedTxnsII?: string[];
    endDate?: string;
    startDate?: string;
  } | null;
};

type Action =
  | { type: "DATA_STATE"; payload: {}|null }
  | { type: "TOGGLE"; payload: boolean }
  | { type: "TOGGLE_APP"; payload: boolean }
  | { type: "OPEN"; payload: boolean };

// Initial state
const initialState: State = {

  isToggle: false,
  isToggleApp: false,
  open: false,
  dataState: null,
};

// Create the context
const GlobalContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

// Reducer function to handle actions
const globalReducer = (state: State, action: Action): State => {
  switch (action.type) {
   
    case "DATA_STATE":
      return { ...state, dataState: action.payload };
   
   
    case "OPEN":
      return { ...state, open: action.payload };
   
   
    case "TOGGLE":
      return { ...state, isToggle: action.payload };
   
    case "TOGGLE_APP":
      return { ...state, isToggleApp: action.payload };
    default:
      return state;
  }
};


export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(globalReducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};


export const useGlobalContext = () => useContext(GlobalContext);
