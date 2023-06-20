import React from "react";
import styled from "styled-components";

const StatisticCard = ({ card }) => {
    return (
        <Container>
            <div className="card-wrap">
                <div className="card">
                    <div className="left">
                        <p>Нийт захиалга</p>
                        <h5>{card.total}</h5>
                    </div>
                    <div className="right">
                        <img className='graph' src={`/img/test/chart.svg`} alt='graph' />
                    </div>
                </div>
                <div className="card">
                    <div className="left">
                        <p>Баталгаажсан</p>
                        <h5>{card.confirmed}</h5>
                    </div>
                    <div className="right">
                        <img className='graph' src={`/img/test/chart.svg`} alt='graph' />
                    </div>
                </div>
                <div className="card">
                    <div className="left">
                        <p>Цуцлагдсан</p>
                        <h5>{card.canceled}</h5>
                    </div>
                    <div className="right">
                        <img className='graph' src={`/img/test/chart.svg`} alt='graph' />
                    </div>
                </div>
                <div className="card">
                    <div className="left">
                        <p>Хүлээгдэж буй</p>
                        <h5>{card.expect}</h5>
                    </div>
                    <div className="right">
                        <img className='graph' src={`/img/test/chart.svg`} alt='graph' />
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default StatisticCard

const Container = styled.div`
.card-wrap{
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    gap: ${props => props.theme.LayoutGap}px;
    .card{
        display: flex;
        align-items: center;
        justify-content: space-between;
        border: 1px solid ${props => props.theme.sectionBorderColor};
        border-radius: 15px;
        padding: 25px 15px 25px 30px;
        width: calc((100% - 39px) / 4);
        gap: ${props => props.theme.LayoutGap}px;
        background: ${props => props.theme.boxBackground};
        cursor: pointer;
        .left{
            display: flex;
            flex-direction: column;
            gap: ${props => props.theme.LayoutGap}px;
            p{
                font-weight: 400;
                text-transform: uppercase;
                color: ${props => props.theme.textColor};
                line-height: 140%;
            }
            h5{
                font-size: ${props => props.theme.fs5};
                font-weight: 700;
                color: ${props => props.theme.textColor};
            }
        }
        .right{
            img{
                width: 60px;
            }
        }
    }
}
`