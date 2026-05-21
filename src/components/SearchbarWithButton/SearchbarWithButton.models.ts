import type { Ref } from "react";

export default interface SearchbarProps {
  placeholder: string;
  buttonTxt: string;
  ref: Ref<HTMLInputElement> | undefined;
  handleClick: () => void;
}
