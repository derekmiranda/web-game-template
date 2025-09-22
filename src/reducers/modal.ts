import type { GameState } from "../types";
import type { BaseAction, OpenModalAction } from "./actions";

const modalReducer = (state: GameState, action: BaseAction) => {
  switch (action.type) {
    case "open_modal": {
      const a = action as OpenModalAction;
      return {
        ...state,
        modalStack: state.modalStack.concat(a.modalData),
      };
    }

    case "close_modal": {
      return {
        ...state,
        // remove last
        modalStack: state.modalStack.filter((_, i, a) => i !== a.length - 1),
      };
    }
  }
  return state;
};

export default modalReducer;
