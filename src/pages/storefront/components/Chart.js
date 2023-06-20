import { Progress } from "antd";
import React from "react";
import styled from "styled-components";

const Chart = ({ chart }) => {
    return (
        <Container>
            <div className="chart-wrap">
                <h3>Хүргэлтийн статистик</h3>
                <div className="numbers">
                    <div className="number">
                        <h1>{chart.delivered}</h1>
                        <div className="status">
                            <div className="ellipse" style={{ "background": `#45C025` }}></div>
                            <p>Хүргэгдсэн</p>
                        </div>
                    </div>
                    <div className="number">
                        <h1>{chart.notdelivered}</h1>
                        <div className="status">
                            <div className="ellipse" style={{ "background": `#FFCB00` }}></div>
                            <p>Хүргэгдээгүй</p>
                        </div>
                    </div>
                    <div className="number">
                        <h1>{chart.canceled}</h1>
                        <div className="status">
                            <div className="ellipse" style={{"background": `#D7415D`}}></div>
                            <p>Буцаагдсан</p>
                        </div>
                    </div>
                </div>
                <div className="chart">
                    <div className="progress-wrap">
                        <div className="progress">
                            <Progress percent={40} />
                            <p>Хүргэгдсэн</p>
                        </div>
                        <div className="progress">
                            <Progress percent={45} />
                            <p>Хүргэгдээгүй</p>
                        </div>
                        <div className="progress">
                            <Progress percent={5} />
                            <p>Буцаагдсан</p>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default Chart

const Container = styled.div`
height: 100%;
.chart-wrap{
    border: 1px solid ${props => props.theme.sectionBorderColor};
    border-radius: 15px;
    background: ${props => props.theme.boxBackground};
    padding: 25px 30px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    h3{
        text-transform: uppercase;
        font-size: ${props => props.theme.fs2};
        color: ${props => props.theme.textColor};
    }
    .numbers{
        width: 100%;
        display: flex;
        justify-content: space-around;
        padding: 25px 0;
        .number{
            display: flex;
            flex-direction: column;
            align-items: center;
            h1{
                font-size: ${props => props.theme.xl};
                color: ${props => props.theme.textColor};
            }
            .status{
                display: flex;
                align-items: center;
                gap: 5px;
                .ellipse{
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                }
                p{
                    color: ${props => props.theme.lightTextColor};
                }
            }
        }
    }
    .chart{
        .progress-wrap{
            .progress{
                display: flex;
                justify-content: space-between;
                align-items: center;
                .ant-progress{
                    width: 85%;
                }
                p{
                    width: 15%
                    text-align: end;
                    color: ${props => props.theme.lightTextColor};
                }
            }
        }
    }
}
`