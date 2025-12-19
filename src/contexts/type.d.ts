export type StateType = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  password: string;
};

export type ActionType =
  | {
      type: "SET_LENGTH";
      payload: number;
    }
  | {
      type: "TOGGLE_UPPER";
    }
  | {
      type: "TOGGLE_LOWER";
    }
  | {
      type: "TOGGLE_NUMBERS";
    }
  | {
      type: "TOGGLE_SYMBOLS";
    }
  | {
      type: "GENERATE_PASSWORD";
    };

export type ContextType = {
  state: StateType;
  dispatch: Dispatch<ActionType>;
};

export type StrengthLevelType = 0 | 1 | 2 | 3 | 4;
