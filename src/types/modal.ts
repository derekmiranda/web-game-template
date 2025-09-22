export type ModalView = "WIN" | "LOSE";
export interface ModalViewProps {
  title?: string;
  content?: string | string[];
  closeText?: string;
  removeDefaultClose?: boolean;
}

export interface ModalData {
  view: ModalView;
  props?: ModalViewProps;
}
