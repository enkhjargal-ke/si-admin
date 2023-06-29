import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Filter from "./Filter";
import Grid from "./Grid";
import List from "./List";
import { Auth } from 'aws-amplify';
import axios from "axios";
import { useLoad } from "contexts/theme";

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'

const MainWrapper = ({ handleSetSelected, selected, setDetail, setDetailInfo, detailInfo, setMove }) => {
    const { useLoading } = useLoad()
    const [data, setData] = useState({})

    const fetch = async () => {
        const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        const token = { headers: { Authorization: `Bearer ${session.accessToken.jwtToken}`, } }
        useLoading(true)
        try {
            const res = await axios.post(`http://192.168.230.160:3003/image/list`, { webId: "c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840" }, token)
            setData(res.data.data)
        } catch (err) {
            console.log(err, "err")
        } finally {
            useLoading(false)
        }
    };

    useEffect(() => {
        fetch()
    }, [])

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
                        <p>1 folder - 1 assets</p>
                        <DeleteButton>Delete</DeleteButton>
                        <Button onClick={() => setMove(true)}>Move</Button>
                    </div>
                }
            </div>
            {grid == true
                ?
                <List handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} media={data} setDetailInfo={setDetailInfo} detailInfo={detailInfo}/>
                :
                <Grid handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} media={data} setDetailInfo={setDetailInfo} detailInfo={detailInfo} />
            }
        </Container>
    )
}

export default MainWrapper

const Container = styled.div`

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