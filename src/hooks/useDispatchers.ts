import { useContext, useCallback } from "react";
import context from "../context";
import type { ModalData } from "../types/modal";
import type { CloseModalAction, OpenModalAction } from "../reducers/actions";

// const createDispatchProplessAction =
//   (type: ActionType, dispatch: Dispatch<BaseAction>) => () =>
//     dispatch({ type });

export default function useDispatchers() {
  const { dispatch } = useContext(context);

  const openModal = useCallback(
    (modalData: ModalData) =>
      dispatch({ type: "open_modal", modalData } as OpenModalAction),
    [dispatch]
  );

  const closeModal = useCallback(
    (closePeekModals?: boolean) =>
      dispatch({ type: "close_modal", closePeekModals } as CloseModalAction),
    [dispatch]
  );

  return {
    openModal,
    closeModal,
  };
}
