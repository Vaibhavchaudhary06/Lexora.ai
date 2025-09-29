import React, { createContext, useReducer } from "react";

const initialState = {
  darkMode: true,
  inputType: "paste", // paste | file | youtube
  inputText: "",
  file: null,
  youtubeUrl: "",
  loading: false,
  result: null,
  error: null
};

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };
    case "SET_INPUT_TYPE":
      return { ...state, inputType: action.payload, result: null, error: null };
    case "SET_INPUT_TEXT":
      return { ...state, inputText: action.payload };
    case "SET_FILE":
      return { ...state, file: action.payload };
    case "SET_YOUTUBE":
      return { ...state, youtubeUrl: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_RESULT":
      return { ...state, result: action.payload, loading: false, error: null };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR":
      return { ...initialState, darkMode: state.darkMode };
    default:
      return state;
  }
}

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
