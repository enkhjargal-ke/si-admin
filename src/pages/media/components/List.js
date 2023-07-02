import React from "react";
import styled from "styled-components";
import Svg from '../svg'
import Pagination from "./Pagination";

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"

const List = ({ media, selected, handleSetSelected, setDetail, setIsFileShow, setDetailInfo, detailInfo, setSearch, fetch, setPaginateNumber, paginateNumber }) => {
    const detectSelected = (img) => {
        let tmp = false;
        selected?.map((inst) => {
            if (inst._id === img._id) tmp = true;
        });
        return tmp;
    }
    const handleEdit = (data) => {
        setDetailInfo(data)
        setDetail(true)
    }

    console.log(media, "ain");
    return (
        <Container>
            {media.images?.length > 0 &&
                <table>
                    <tr>
                        <th><div className="selected"></div></th>
                        <th>Харагдац</th>
                        <th>Файл</th>
                        <th>Файлын төрөл</th>
                        <th>Файлын хэмжээ</th>
                        <th>Үүссэн огноо</th>
                        <th></th>
                    </tr>
                    {media.folders?.map((data, i) => (
                        <tr key={i}>
                            <td></td>
                            <td>
                                <div className="preview">
                                    <Svg name="folder" color="#6CB7F1" size="24px" />
                                </div>
                            </td>
                            <td>{data.key}</td>
                            <td style={{ "text-transform": "uppercase" }}>Folder</td>
                            <td style={{ "text-transform": "uppercase" }}>57KB</td>
                            <td>June 26, 2023</td>
                            <td></td>
                        </tr>
                    ))}
                    {media.images?.map((data, i) => (
                        <tr key={i}>
                            <td>
                                {detectSelected(data) ? (
                                    <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                        <Svg name="check" size="24px" />
                                    </div>
                                ) : (
                                    <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                )}
                            </td>
                            <td>
                                <div className="preview">
                                    <img src={data._source.url} alt='img' />
                                </div>
                            </td>
                            <td>{data._source.title}</td>
                            <td style={{ "text-transform": "uppercase" }}>{data._source.ext}</td>
                            <td style={{ "text-transform": "uppercase" }}>57KB</td>
                            <td>June 26, 2023</td>
                            <td onClick={() => handleEdit(data)}><Svg name="edit" color={lightTextColor} size="16px" /></td>
                        </tr>
                    ))}
                </table>
            }
            <Pagination fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber}/>
        </Container>
    )
}

export default List

const Container = styled.div`
width: 100%;
    background: white;
    border-radius: 4px;
    padding: 15px 25px;
    box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
    table{
        width: 100%;
        background: white;
        border-radius: 4px;
        tr{
            th, td{
                padding: 10px 20px;
                text-align: left;
                border-bottom: 1px solid ${borderColor};
                &:first-of-type{
                    padding: 0;
                    padding-left: 10px;
                }
                .selected_sign {
                    width: 18px;
                    height: 18px;
                    z-index: 1;
                    background: ${mainColor};
                    border-radius: 4px;
                    svg{
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        color: #fff;
                        path{
                            fill: #fff;
                        }
                    }
                }
                .selected{
                    width: 18px;
                    height: 18px;
                    background: white;
                    border-radius: 4px;
                    z-index: 1;
                    border: 1px solid ${borderColor};
                }
                .preview{
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    img{
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        border-radius: 50%;
                    }
                }
            }
            th{
                text-transform: uppercase;
                color: ${lightTextColor}
                font-size: 11px;
            }
            td{
                color: ${textColor};
                cursor: pointer;
                font-size: 13px;
                &:last-of-type{
                    padding: 0;
                    text-align: right;
                }
            }
        }
    }
`