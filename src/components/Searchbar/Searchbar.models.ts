export default interface SearchbarProps {
  placeholder: string;
  buttonTxt: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClick: () => void;
}
