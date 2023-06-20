import React from "react";
import { useLoad } from "contexts/theme";
import { Spin } from "antd"
import styled from "styled-components"

const Loading = () => {
    const { loading } = useLoad()
    if (!loading) return
    return (
        <MainLoadStyle className="loading">
            <Spin size="large" />
            <div />
        </MainLoadStyle>
    )
}
export default Loading

const MainLoadStyle = styled.div`
    position:fixed;
    z-index:10000;
    top:0;
    left:0;
    width:100vw;
    height:100vh;
    background-color:rgba(255,255,255,0.4);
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