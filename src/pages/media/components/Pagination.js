import React from "react";
import styled from "styled-components";
import Svg from '../svg'

const mainColor = "#4db9aa"
const border = '#4db9aa1a'

const Pagination = ({
    totalPages,
    currentPage,
    itemsPerPage,
    fetch,
}) => {
    return (
        <Container>
            <div className="pagination-wrap">
                <div className="icon" onClick={() => fetch(currentPage > 1 ? (currentPage - 1) : 1, itemsPerPage)}>
                    <Svg name="prev" />
                </div>
                {new Array(totalPages).fill(Math.random()).map((el, i) => {
                    if (
                        (i + 1 > currentPage - 5 && i + 1 <= currentPage + 5) ||
                        (i + 1 <= 10 && currentPage < 5)
                    ) {
                        return (
                            <div
                                className={`icon ${currentPage == i + 1 ? "active" : ""}`}
                                onClick={() => fetch(i + 1, itemsPerPage)}
                                key={i}
                            >
                                {i + 1}
                            </div>
                        );
                    }
                })}
                <div className="icon" onClick={() => fetch(currentPage < totalPages ? (currentPage + 1) : totalPages, itemsPerPage)}>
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
    .active {
      background-color: ${mainColor};
      color: white;
    }
}
`