import type { FormEvent } from "react";
import usePassword from "../../contexts/usePassword";
import CheckBoxGroup from "../CheckBoxGroup/CheckBoxGroup";
import Slider from "../Slider/Slider";
import Strength from "../Strength/Strength";
import { ButtonStyle, CheckboxWrapper, FormStyle } from "./FormCard.style";

const FormCard = () => {
  const { state, dispatch } = usePassword();

  function handleForm(e: FormEvent) {
    e.preventDefault();
    dispatch({ type: "GENERATE_PASSWORD" });
  }
  return (
    <FormStyle onSubmit={handleForm}>
      <Slider />
      <CheckboxWrapper>
        <CheckBoxGroup
          label="Include Uppercase Letters"
          checked={state.uppercase}
          setChecked={() => dispatch({ type: "TOGGLE_UPPER" })}
        />
        <CheckBoxGroup
          label="Include Lowercase Letters"
          checked={state.lowercase}
          setChecked={() => dispatch({ type: "TOGGLE_LOWER" })}
        />
        <CheckBoxGroup
          label="Include Numbers"
          checked={state.numbers}
          setChecked={() => dispatch({ type: "TOGGLE_NUMBERS" })}
        />
        <CheckBoxGroup
          label="Include Symbols"
          checked={state.symbols}
          setChecked={() => dispatch({ type: "TOGGLE_SYMBOLS" })}
        />
      </CheckboxWrapper>

      <div>
        <Strength />

        <ButtonStyle type="submit">
          <span>GENERATE</span>
          <svg width="12" height="12" xmlns="http://www.w3.org/2000/svg">
            <path d="m5.106 12 6-6-6-6-1.265 1.265 3.841 3.84H.001v1.79h7.681l-3.841 3.84z" />
          </svg>
        </ButtonStyle>
      </div>
    </FormStyle>
  );
};

export default FormCard;
