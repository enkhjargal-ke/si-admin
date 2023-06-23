import React from "react";
import styled from "styled-components";
import Svg from '../svg'

const mainColor = "#4db9aa"
const border = '#4db9aa1a'

const Pagination = () => {
    return (
        <Container>
            <div className="pagination-wrap">
                <div className="icon">
                    <Svg name="prev" />
                </div>
                <div className="numbers"></div>
                <div className="ellipse">
                    <Svg name="next" />
                </div>
            </div>
        </Container>
    )
}

export default Pagination

const Container = styled.div`
display: flex;
justify-content: end;
padding: 30px 0;
.pagination-wrap{
    display: flex;
    gap: 15px;
    .icon{
        svg{
            width: 12px;
            height: 12px;
            path{
                
            }
        }
    }
}
`