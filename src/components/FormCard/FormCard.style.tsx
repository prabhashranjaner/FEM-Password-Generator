import styled from "styled-components";
import media from "../../styles/media";

export const FormStyle = styled.form`
  padding: 1.6rem;
  background-color: var(--col-grey-800);
  display: grid;
  gap: 3.2rem;

  ${media.tablet} {
    padding: 3.2rem;
  }
`;

export const CheckboxWrapper = styled.div`
  display: grid;
  gap: 1.6rem;
`;

export const ButtonStyle = styled.button`
  background-color: var(--col-green);
  color: var(--col-grey-800);
  padding: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 5.6rem;
  gap: 1.6rem;
  font-size: 1.6rem;
  font-weight: bold;
  width: 100%;
  border: 2px solid var(--col-green);
  margin-top: 1.6rem;
  cursor: pointer;
  transition: all 0.3s;

  svg {
    fill: #24232c;
    padding-bottom: 2px;
  }

  &:hover {
    background-color: transparent;
    color: var(--col-green);

    svg {
      fill: var(--col-green);
    }
  }

  ${media.tablet} {
    height: 6.5rem;
    padding: 2.4rem;
  }
`;
