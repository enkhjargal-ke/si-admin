import React from "react";
import { useLoad } from "contexts/theme";
import { Spin } from "antd"
import styled from "styled-components"

const Loading = ({ load, inside }) => {
    const { loading, darkMode } = useLoad()
    if (!loading && !load) return
    return (
        <MainLoadStyle className="loading" darkMode={darkMode} inside={inside}>
            <Spin size="large" />
            <div />
        </MainLoadStyle>
    )
}
export default Loading

const MainLoadStyle = styled.div`
    position: ${props=>props.inside ? `absolute`: `fixed`};
    z-index:10000;
    top:0;
    left:0;
    width: ${props=>props.inside ? `100%`: `100vw`};
    height: 100vh;
    background-color:${props=>props.darkMode?props.theme.maskBackground:`rgba(255,255,255, 0.4)`};
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:space-evenly;
`

// const useLoader = () => {
//   const [loading, setLoading] = useState(false);
//   return [
//     loading ? <MainLoad /> : null,
//     () => setLoading(true),
//     () => setLoading(false),
//   ];
// };
// export default useLoader;