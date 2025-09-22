import { useReducer } from "react";
import gameStateReducer from "../reducers";
import type { GameState } from "../types";

export const useGameState = (initialState: GameState) => {
  const [state, dispatch] = useReducer(gameStateReducer, initialState);
  return {
    state,
    dispatch,
  };
};
