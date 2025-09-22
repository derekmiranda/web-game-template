import type { ModalData } from "./modal";

export interface GameState {
  modalStack: ModalData[];
}

export type PartialRecord<K extends string, T> = {
  [P in K]?: T;
};
