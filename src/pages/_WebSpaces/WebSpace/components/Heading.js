import styled from 'styled-components';

const Heading = styled.div`
    background: white;
    border-radius: 15px;
    display: flex;
    padding: 15px;
    align-items: center;
    justify-content: space-between;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 4px 0px;
    & > img {
        height: 50px;
        box-shadow: rgba(0, 0, 0, 0.25) 0px 2px 4px 0px;
        border-radius:4px;
    }
    & > div {
        display:flex;
        align-items:center;
        svg {
            margin-right:6px;
        }
    }
`;

export default Heading;
