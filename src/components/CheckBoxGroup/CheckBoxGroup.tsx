import type { Dispatch, SetStateAction } from "react";
import { CheckboxStyle, WrapperStyle } from "./CheckBoxGroup.style";

type PropsType = {
  label: string;
  checked: boolean;
  setChecked: Dispatch<SetStateAction<boolean>>;
};

const CheckBoxGroup = ({ label, checked, setChecked }: PropsType) => {
  return (
    <WrapperStyle>
      <CheckboxStyle
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <span>{label}</span>
    </WrapperStyle>
  );
};

export default CheckBoxGroup;
