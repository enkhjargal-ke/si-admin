import React, { useState } from "react";
import styled from "styled-components";
import Detail from "./components/Detail";
import Filter from "./components/Filter";
import Folder from "./components/Folder";
import Grid from "./components/Grid";
import List from "./components/List";
import Move from "./components/Move";
import MediaComponent from "./MediaComponent";
import Svg from './svg'

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'
const textColor = "#4a5360"
const lightTextColor = "#666688"

const Media = ({ images }) => {
    const media = [
        {
            id: 1,
            url: "https://images.pexels.com/photos/4901984/pexels-photo-4901984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 2,
            url: "https://images.pexels.com/photos/9354562/pexels-photo-9354562.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 3,
            url: "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 4,
            url: "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        }
    ]

    const folder = [
        {
            title: "test",
            id: 10,
            location: "media library",
            folder: [
                {
                    title: "aaan",
                    location: "media library/test"
                }
            ],
            assets: 0
        },
        {
            title: "qwerty",
            id: 20,
            location: "media library",
            folder: 0,
            assets: [
                "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            ]
        },
    ]

    const [move, setMove] = useState(false)
    const [file, setFile] = useState(false)
    const [grid, setGrid] = useState(false)
    const [isFileShow, setIsFileShow] = React.useState(false);
    const [detail, setDetail] = React.useState(false);
    const [selected, setSelected] = useState(images ? images : []);

    const toggleClass = () => {
        if (grid === true)
            setGrid(false);
        else
            setGrid(true);
    };

    const handleSetSelected = (img) => {
        const selectedCopy = [...selected];
        const found = selectedCopy.find((item) => item.id === img.id);
        const index = selectedCopy.indexOf(img);
        if (found) {
            selectedCopy.splice(index, 1);
            // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
            return setSelected(selectedCopy);
        }
        selectedCopy.push(img);
        // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
        setSelected(selectedCopy);
    };

    return (
        <Container>
            <div className="head_title">
                <div className="text">Media Library</div>
                <div className="button">
                    <SecondaryButton onClick={() => setFile()}><Svg name="add" color={mainColor} /> Шинэ хавтас үүсгэх</SecondaryButton>
                    <PrimaryButton onClick={() => setIsFileShow()}><Svg name="add" color={mainColor} /> Шинэ файл нэмэх</PrimaryButton>
                </div>
            </div>
            <Filter toggleClass={toggleClass} grid={grid} handleSetSelected={handleSetSelected} />
            <div className="body">
                {selected.length > 0 &&
                    <div className="checkbox-wrap">
                        <p>1 folder - 1 assets</p>
                        <DeleteButton>Delete</DeleteButton>
                        <SecondaryButton onClick={() => setMove()}>Move</SecondaryButton>
                    </div>
                }
            </div>
            {grid !== false
                ?
                <List handleSetSelected={handleSetSelected} setDetail={setDetail} media={media} />
                :
                <Grid handleSetSelected={handleSetSelected} setDetail={setDetail} media={media} folder={folder} setIsFileShow={setIsFileShow} />
            }
            {file !== false && <Folder hideThis={() => setFile(false)} />}
            {move !== false && <Move setOpen={setMove} />}
            {isFileShow !== false && <MediaComponent hideThis={() => setIsFileShow(false)} />}
            {detail !== false && <Detail hideThis={() => setDetail(false)} />}
        </Container>
    )
}

export default Media

const Container = styled.div`
.head_title{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30px 0;
    .text{
        color: ${textColor};
        font-size: 2rem;
        font-weight: 700;
        line-height: 1.25;
    }
    .button{
        display: flex;
        align-items: center;
        gap: 8px;
    }
}
.body{
    width: 100%;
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

const SecondaryButton = styled.div`
padding:10px 20px;
align-items: center;
width: fit-content;
gap: 10px;
display: flex;
border-radius: 4px;
background: ${secondaryColor};
color: ${mainColor};
font-weight: 700;
cursor: pointer;
font-size: 12px;
border: 1px solid ${mainColor};
svg{
    path{
        fill: ${mainColor};
    }
}
&:hover{
    background: white;
}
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

const PrimaryButton = styled.div`
padding:10px 20px;
align-items: center;
gap: 10px;
display: flex;
border-radius: 4px;
background: ${mainColor};
color: white;
font-weight: 700;
cursor: pointer;
font-size: 12px;
svg{
    path{
        fill: white;
    }
}
&:hover{
    background: white;
    color: ${mainColor};
    svg{
    path{
        fill: ${mainColor};
    }
}
}
`