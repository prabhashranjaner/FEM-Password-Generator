import styled from "styled-components";
import media from "./styles/media";
import FormCard from "./components/FormCard/FormCard";
import Display from "./components/Display/Display";

const AppWrapperStyle = styled.main`
  width: 90vw;
  max-width: 54rem;
  display: grid;
  gap: 1.6rem;
`;

const LogoStyle = styled.h1`
  color: var(--col-grey-600);
  font-weight: bold;
  font-size: 1.6rem;
  text-align: center;

  ${media.tablet} {
    font-size: 2.4rem;
  }
`;

function App() {
  return (
    <AppWrapperStyle>
      <LogoStyle>Password Generator</LogoStyle>
      <Display />
      <FormCard />
    </AppWrapperStyle>
  );
}

export default App;
