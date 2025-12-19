import type { ActionType, StateType } from "./type";

export const initialState: StateType = {
  length: 0,
  uppercase: false,
  lowercase: false,
  numbers: false,
  symbols: false,
  password: "",
};

export function countEnabled(state: StateType) {
  return (
    Number(state.lowercase) +
    Number(state.uppercase) +
    Number(state.numbers) +
    Number(state.symbols)
  );
}

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function randomChar(str: string) {
  return str[Math.floor(Math.random() * str.length)];
}

function generatePassword(state: StateType) {
  let pool = "";
  const required: string[] = [];

  if (state.uppercase) {
    pool += UPPERCASE;
    required.push(randomChar(UPPERCASE));
  }
  if (state.lowercase) {
    pool += LOWERCASE;
    required.push(randomChar(LOWERCASE));
  }
  if (state.numbers) {
    pool += NUMBERS;
    required.push(randomChar(NUMBERS));
  }
  if (state.symbols) {
    pool += SYMBOLS;
    required.push(randomChar(SYMBOLS));
  }

  if (!pool) return "";

  const remainingLength = state.length - required.length;
  const result = [...required];

  for (let i = 0; i < remainingLength; i++) {
    result.push(randomChar(pool));
  }

  return shuffle<string>(result).join("");
}

function shuffle<T>(array: T[]): T[] {
  const result = [...array]; // avoid mutating original

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export default function reducer(state: StateType, action: ActionType) {
  switch (action.type) {
    case "SET_LENGTH": {
      const enabledLength = countEnabled(state);

      return { ...state, length: Math.max(action.payload, enabledLength) };
    }

    case "TOGGLE_UPPER": {
      const newState = { ...state, uppercase: !state.uppercase };
      const enabledLength = countEnabled(newState);
      return {
        ...state,
        uppercase: !state.uppercase,
        length: Math.max(state.length, enabledLength),
      };
    }

    case "TOGGLE_LOWER": {
      const newState = { ...state, lowercase: !state.lowercase };
      const enabledLength = countEnabled(newState);
      return {
        ...state,
        lowercase: !state.lowercase,
        length: Math.max(state.length, enabledLength),
      };
    }
    case "TOGGLE_NUMBERS": {
      const newState = { ...state, numbers: !state.numbers };
      const enabledLength = countEnabled(newState);
      return {
        ...state,
        numbers: !state.numbers,
        length: Math.max(state.length, enabledLength),
      };
    }
    case "TOGGLE_SYMBOLS": {
      const newState = { ...state, symbols: !state.symbols };
      const enabledLength = countEnabled(newState);
      return {
        ...state,
        symbols: !state.symbols,
        length: Math.max(state.length, enabledLength),
      };
    }

    case "GENERATE_PASSWORD": {
      const password = generatePassword(state);
      return { ...state, password };
    }

    default:
      return state;
  }
}
