import { createContext, type Dispatch } from "react";
import { defaultState } from "./reducers";
import type { GameState } from "./types";
import type { BaseAction } from "./reducers/actions";

export interface GameStateContext {
  state: GameState;
  dispatch: Dispatch<BaseAction>;
}

export default createContext<GameStateContext>({
  state: defaultState,
  dispatch: () => {},
});
