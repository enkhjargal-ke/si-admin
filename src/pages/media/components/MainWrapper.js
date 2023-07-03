import React from "react";
import styled from "styled-components";
import Filter from "./Filter";
import Grid from "./Grid";
import List from "./List";

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'
const lightTextColor = "#666688"

const MainWrapper = ({ hideThis, setImage, handleSetSelected, selected, setDetail, setDetailInfo, detailInfo, setMove, data, setSearch, fetch, setPaginateNumber, paginateNumber }) => {

    const [grid, setGrid] = React.useState(false)
    const toggleClass = () => {
        if (grid === true)
            setGrid(false)
        else
            setGrid(true)
    }

    return (
        <Container>
            <Filter toggleClass={toggleClass} grid={grid} handleSetSelected={handleSetSelected} />
            <div className="body">
                {selected.length > 0 &&
                    <div className="checkbox-wrap">
                        <p><b>{selected.length}</b> файл сонгогдсон байна.</p>
                        <DeleteButton>Устгах</DeleteButton>
                        <Button onClick={() => setMove(true)}>Move</Button>
                    </div>
                }
            </div>
            {grid == true
                ?
                <List handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} media={data} setDetailInfo={setDetailInfo} detailInfo={detailInfo} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} setSearch={setSearch} />
                :
                <Grid hideThis={hideThis}  setImage={setImage} setSearch={setSearch} handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} media={data} setDetailInfo={setDetailInfo} detailInfo={detailInfo} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} />
            }
        </Container>
    )
}

export default MainWrapper

const Container = styled.div`
.body{
    .checkbox-wrap{
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 30px;
        p{
            font-size: 16px;
            color: ${lightTextColor};
        }
    }
}
`

const Button = styled.div`
padding:10px 20px;
align-items: center;
gap: 10px;
display: flex;
border-radius: 4px;
background: ${secondaryColor};
color: ${mainColor};
font-weight: 700;
cursor: pointer;
font-size: 12px;
`

const DeleteButton = styled.div`
padding:10px 20px;
align-items: center;
width: fit-content;
gap: 10px;
display: flex;
border-radius: 4px;
background: #fcecea;
color: #b72b1a;
font-weight: 700;
border: 1px solid rgb(245, 192, 184);
cursor: pointer;
font-size: 12px;
svg{
    path{
        fill: ${mainColor};
    }
}
&:hover{
    background: white;
}
`