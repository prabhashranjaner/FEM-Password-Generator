import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.label`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  cursor: pointer;

  ${media.tablet} {
    gap: 2.4rem;
  }

  span {
    font-size: 1.8rem;
  }
`;

export const CheckboxStyle = styled.input`
  appearance: none;
  width: 2rem;
  height: 2rem;
  cursor: pointer;
  background-color: transparent;
  border: 2px solid white;
  transition: all 0.3s;

  &:hover {
    border-color: var(--col-green);
  }

  &::after {
    content: url("/images/icon-check.svg");
    position: relative;
    bottom: -2px;
    left: 1px;
    transition: all 0.3s;
    opacity: 0;
  }

  &:checked {
    background-color: var(--col-green);
    border-color: var(--col-green);

    &::after {
      opacity: 1;
    }
  }
`;
