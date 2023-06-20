import React from "react";
import styled from "styled-components";

const UserCard = ({ users }) => {
    return (
        <Container>
            <div className="card-wrap">
                <div className="card">
                    <p>Нийт хэрэглэгч</p>
                    <div className="number">
                        <h5>{users.total}</h5>
                        <div className="percent">+25%</div>
                    </div>
                </div>
                <div className="card">
                    <p>Баталгаажсан хэрэглэгч</p>
                    <div className="number">
                        <h5>{users.active}</h5>
                        <div className="percent">+25%</div>
                    </div>
                </div>
                <div className="card">
                    <p>Баталгаажаагүй хэрэглэгч</p>
                    <div className="number">
                        <h5>{users.inactive}</h5>
                        <div className="percent">+25%</div>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default UserCard

const Container = styled.div`
width: 100%;
.card-wrap{
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.LayoutGap}px;
    .card{
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        border: 1px solid ${props => props.theme.sectionBorderColor};
        border-radius: 15px;
        padding: 25px 30px;
        width: 100%;
        gap: ${props => props.theme.LayoutGap}px;
        cursor: pointer;
        background: ${props => props.theme.boxBackground};
        p{
            font-weight: 400;
            text-transform: uppercase;
            color: ${props => props.theme.textColor};
            line-height: 140%;
        }
        .number{
            display: flex;
            align-items: center;
            width: 100%;
            justify-content: space-between;
            h5{
                font-size: ${props => props.theme.fs5};
                font-weight: 700;
                color: ${props => props.theme.textColor};
            }
            .percent{
                padding: 5px;
                border-radius: 6px;
                background: ${props => props.theme.lightMainColor};
                color: ${props => props.theme.mainColor};
            }
        }
    }
}
`