import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Upload from "./components/Upload";
import Main from "./components/Main";
import Detail from "./components/Detail";
import Folder from "./components/Folder";
import Move from "./components/Move";
import Modal from "./components/Modal";
import MediaModal from "./components/MediaModal";
import MainWrapper from "./components/MainWrapper";
import useCustomSearchParams from "miscs/CustomSearchParams";
import { useLoad } from "contexts/theme";
import { Auth } from 'aws-amplify';
import axios from "axios";

const Media = ({ page, hideThis, images, modal, setImage, onCancel, open }) => {
    const [isUploadMode, setIsUploadMode] = useState(false)
    const [folderModal, setFolderModal] = useState(false)
    const [detail, setDetail] = React.useState(null)
    const outsideRef = React.useRef()
    const [detailInfo, setDetailInfo] = useState(null)

    const [selected, setSelected] = useState(images ? images : [])
    const [move, setMove] = React.useState(false)
    const [paginateNumber, setPaginateNumber] = React.useState(2)
    const [search, setSearch] = useCustomSearchParams()
    const { useLoading } = useLoad()
    const [data, setData] = useState({})

    const fetch = async (number = 1, size = paginateNumber) => {
        const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        const token = { headers: { Authorization: `Bearer ${session.accessToken.jwtToken}`, } }
        useLoading(true)
        try {
            const res = await axios.post(`https://content-service.siro.mn/image/list`, { webId: "c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840", pagination: { size: size, number: number } }, token)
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

    // data select
    const handleSetSelected = (img) => {
        const selectedCopy = [...selected]
        const found = selectedCopy.find((item) => item._id === img._id)
        const index = selectedCopy.indexOf(img)
        if (found) {
            selectedCopy.splice(index, 1)
            // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1))
            return setSelected(selectedCopy)
        }
        selectedCopy.push(img)
        // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1))
        setSelected(selectedCopy)
    }

    // const handleFinish = () => {
    //     hideThis()
    // }

    const details = {
        detail: {
            Component: Detail,
            detail: detail,
            hideThis: hideThis,
            setDetail: setDetail,
            detailInfo: detailInfo,
            setData: setData,
            setIsUploadMode: setIsUploadMode
        }
    }

return (
    <Container >
        {page
            ? <MainWrapper handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} setMove={setMove} setDetailInfo={setDetailInfo} setSearch={setSearch} data={data} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} />
            : <MediaModal open={open} onCancel={onCancel}>
                <h4>header upload</h4>
                {/* { end switch hiine  } */}
                <MainWrapper handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} setMove={setMove} setDetailInfo={setDetailInfo} setSearch={setSearch} data={data} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} />
            </MediaModal>
        }

        {/* {
                detail ? (
                    <Detail
                        detail={detail}
                        hideThis={hideThis}
                        setDetail={setDetail}
                        detailInfo={detailInfo}
                        setData={setData}
                        setIsUploadMode={setIsUploadMode}
                    />
                ) :
                    isUploadMode ? (
                        <Upload
                            setIsUploadMode={setIsUploadMode}
                            hideThis={hideThis}
                            selected={selected}
                            setSelected={setSelected}
                            setData={setData}
                        />
                    ) :
                        folderModal ? (
                            <Folder
                                setFolderModal={setFolderModal}
                            />
                        ) : move ? (
                            <Move
                                setMove={setMove}
                            />
                        ) : (
                            <Main
                                setIsUploadMode={setIsUploadMode}
                                setDetail={setDetail}
                                hideThis={hideThis}
                                selected={selected}
                                handleSetSelected={handleSetSelected}
                                // handleFinish={handleFinish}
                                setImage={setImage}
                                setDetailInfo={setDetailInfo}
                                setFolderModal={setFolderModal}
                                setMove={setMove}
                                modal={modal}
                                data={data}
                                setSearch={setSearch}
                                fetch={fetch}
                                setPaginateNumber={setPaginateNumber}
                                paginateNumber={paginateNumber}
                            />
                        )
            } */}
    </Container>
)
}

export default Media

const Container = styled.div``