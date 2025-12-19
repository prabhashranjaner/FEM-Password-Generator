import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.section`
  background-color: var(--col-grey-800);
  padding: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    fill: var(--col-green);
    cursor: pointer;

    &:active,
    &:hover {
      fill: white;
    }
  }

  ${media.tablet} {
    padding-inline: 3.2rem;
  }
`;

export const LabelStyle = styled.span`
  font-size: 2.4rem;
  font-weight: bold;
  color: var(--col-grey-700);

  ${media.tablet} {
    font-size: 3.2rem;
  }
`;

export const PasswordStyle = styled(LabelStyle)`
  color: white;
`;
