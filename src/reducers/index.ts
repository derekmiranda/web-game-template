import type { GameState } from "../types";
import type { BaseAction } from "./actions";
import modalReducer from "./modal";

export const defaultState: GameState = {
  modalStack: [],
};

export const initializeGameState = () => {
  const state = { ...defaultState };
  return state;
};

const state = (state: GameState, action: BaseAction) => {
  const subReducers = [modalReducer];

  for (const subReducer of subReducers) {
    // if return new state, update state
    const resultState = subReducer(state, action);
    if (resultState !== state) {
      return resultState;
    }
  }

  return state;
};

export default state;
