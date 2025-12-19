import { type ChangeEvent } from "react";
import {
  HeaderStyle,
  InputStyle,
  LengthStyle,
  WrapperStyle,
} from "./Slider.style";
import usePassword from "../../contexts/usePassword";
import { countEnabled } from "../../contexts/reducer";

const Slider = () => {
  const { state, dispatch } = usePassword();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const value = Number(e.target.value);
    const min = Number(e.target.min);
    const max = Number(e.target.max);
    dispatch({ type: "SET_LENGTH", payload: value });

    const percent = ((value - min) / (max - min)) * 100;

    e.target.style.setProperty("--progress", `${percent}%`);
  }
  return (
    <WrapperStyle>
      <HeaderStyle>
        <h2>Character Length</h2>

        <LengthStyle>{state.length}</LengthStyle>
      </HeaderStyle>

      <InputStyle
        type="range"
        min={Math.max(0, countEnabled(state))}
        max="20"
        step="1"
        value={state.length}
        onChange={(e) => handleChange(e)}
      />
    </WrapperStyle>
  );
};

export default Slider;
