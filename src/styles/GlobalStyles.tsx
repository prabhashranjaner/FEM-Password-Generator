import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    :root{
        --col-grey-950:#08070B ;
        --col-grey-900: #14131B;
        --col-grey-850: #18171F;
        --col-grey-800: #24232C;
        --col-grey-700:#54535B;
        --col-grey-600: #817D92;  
        --col-grey-200:#E6E5EA;

        --col-green:#A4FFAF;
        --col-yellow:#F8CD65;
        --col-orange:#FB7C58;
        --col-red:#F64A4A;

        --grad:linear-gradient(to right,#14131B, #08070B)
    }

    html{
        font-size: 62.5%;
    }


    body{
        height:100dvh;
         font-family: "JetBrains Mono", monospace;
         background-color: var(--col-grey-950);
         display: flex;
         justify-content: center;
         padding-top: 4rem;
         color:var(--col-grey-200)

    }
`;

export default GlobalStyles;
