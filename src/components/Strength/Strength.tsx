import type { StateType, StrengthLevelType } from "../../contexts/type";
import usePassword from "../../contexts/usePassword";
import {
  LabelStyle,
  RightSideStyle,
  StrengthStyle,
  StrengthWrapperStyle,
  WrapperStyle,
} from "./Strength.Style";

const STRENGTH_COLORS = {
  0: "transparent",
  1: "#F64A4A", // red
  2: "#FB7C58", // orange
  3: "#F8CD65", // yellow
  4: "#A4FFAF",
  5: "#14b8a6",
} as const;

const STRENGTH_LABEL = {
  0: "",
  1: "Very Weak", // red
  2: "Weak", // orange
  3: "medium", // yellow
  4: "strong", // green
  5: "very strong", // green
} as const;

function getPasswordStrength(options: StateType): StrengthLevelType {
  let score = 0;

  if (options.length >= 8) score++;
  if (options.lowercase) score++;
  if (options.uppercase) score++;
  if (options.symbols) score++;
  if (options.numbers) score++;

  return Math.min(score, 5) as StrengthLevelType;
}

const Strength = () => {
  const { state } = usePassword();
  const strength = getPasswordStrength(state);
  const color = STRENGTH_COLORS[strength];
  const label = STRENGTH_LABEL[strength];
  return (
    <WrapperStyle>
      <LabelStyle>STRENGTH</LabelStyle>

      <RightSideStyle>
        <span>{label}</span>

        <StrengthWrapperStyle>
          {Array.from({ length: 5 }, (_, index) => (
            <StrengthStyle
              key={index}
              style={{
                backgroundColor: index < strength ? color : "transparent",
                borderColor: index < strength ? color : "white",
              }}
            />
          ))}
        </StrengthWrapperStyle>
      </RightSideStyle>
    </WrapperStyle>
  );
};

export default Strength;
