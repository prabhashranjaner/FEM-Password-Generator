import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.section`
  background-color: var(--col-grey-850);
  padding: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${media.tablet} {
    padding: 2.4rem;
  }
`;

export const LabelStyle = styled.span`
  font-size: 1.6rem;
  color: var(--col-grey-600);
  font-weight: bold;

  ${media.tablet} {
    font-size: 1.8rem;
  }
`;

export const RightSideStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  span {
    text-transform: uppercase;
    font-size: 1.8rem;
  }
`;

export const StrengthWrapperStyle = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: center;
`;

export const StrengthStyle = styled.div`
  width: 1rem;
  height: 2.6rem;
  border: 2px solid transparent;
`;
