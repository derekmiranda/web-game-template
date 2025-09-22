import type { ModalData } from "../types/modal";

export type ActionType = "open_modal" | "close_modal";

export interface BaseAction {
  type: ActionType;
}

export interface OpenModalAction extends BaseAction {
  type: "open_modal";
  modalData: ModalData;
}

export interface CloseModalAction extends BaseAction {
  type: "close_modal";
  closePeekModals?: boolean;
}
