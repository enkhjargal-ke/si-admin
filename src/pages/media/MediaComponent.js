import React, { useState } from "react";
import styled from "styled-components";
import Upload from "./components/Upload";
import Main from "./components/Main";
import Detail from "./components/Detail";

const MediaComponent = ({ hideThis, images }) => {
    const [isUploadMode, setIsUploadMode] = useState(false)
    const [detail, setDetail] = React.useState(null);
    const outsideRef = React.useRef();
    const [selected, setSelected] = useState(images ? images : []);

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

    const handleFinish = () => {
        hideThis();
    };

    return (
        <Container ref={outsideRef} onClick={(e) => e.target === outsideRef.current && hideThis()}>
            {
                detail ? (
                    <Detail 
                        detail={detail}
                        hideThis={hideThis}
                        setDetail={setDetail}
                    />
                ) :
                isUploadMode ? (
                    <Upload
                        setIsUploadMode={setIsUploadMode}
                        hideThis={hideThis}
                        selected={selected}
                        setSelected={setSelected}
                    />
                ) : (
                    <Main
                        setIsUploadMode={setIsUploadMode}
                        setDetail={setDetail}
                        hideThis={hideThis}
                        selected={selected}
                        handleSetSelected={handleSetSelected}
                        handleFinish={handleFinish}
                    />
                )
            }
        </Container>
    )
}

export default MediaComponent

const Container = styled.div``