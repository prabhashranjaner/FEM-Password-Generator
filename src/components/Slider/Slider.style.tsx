import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.section`
  display: grid;
  gap: 0.8rem;

  ${media.tablet} {
    gap: 1.6rem;
  }
`;

export const HeaderStyle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2 {
    font-weight: bold;
    font-size: 1.6rem;
    line-height: 2rem;

    ${media.tablet} {
      font-size: 1.8rem;
    }
  }
`;

export const LengthStyle = styled.span`
  color: var(--col-green);
  font-size: 2.4rem;

  ${media.tablet} {
    font-size: 3.2rem;
  }
`;

export const InputStyle = styled.input`
  --progress: 0;
  appearance: none;
  -webkit-appearance: none;
  height: 0.8rem;
  background: linear-gradient(var(--col-green), var(--col-green)) no-repeat;
  background-size: var(--progress) 100%;
  background-color: var(--col-grey-850);
  cursor: pointer;

  /* Chrome, Edge, Safari */
  &::-webkit-slider-runnable-track {
    height: 0.8rem;
    background: transparent;
  }

  /* Firefox */
  &::-moz-range-track {
    height: 0.8rem;
    background: transparent;
  }

  /* Chrome, Edge, Safari */
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: 2.6rem;
    width: 2.6rem;
    background: var(--col-grey-200);
    border-radius: 50%;
    margin-top: -12px;
    border: 2px solid var(--col-grey-200);
    transition: all 0.3s;

    &:hover {
      border-color: var(--col-green);
      background-color: var(--col-grey-850);
    }
  }

  /* Firefox */
  &::-moz-range-thumb {
    height: 2.6rem;
    width: 2.6rem;
    background: var(--col-grey-200);
    border: 2px solid var(--col-grey-200);
    border-radius: 50%;
    border: none;
    transition: all 0.3s;

    &:hover {
      border-color: var(--col-green);
      background-color: var(--col-grey-850);
    }
  }
`;
