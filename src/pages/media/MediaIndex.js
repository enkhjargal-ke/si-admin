import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
// import Upload from "./components/Upload"; delete hiine
// import Main from "./components/Main"; delete hiine
// import Modal from "./components/Modal";  delete hiine
import Detail from "./components/Detail";
import Folder from "./components/Folder";
import Move from "./components/Move";
import MediaModal from "./components/MediaModal";
import MainWrapper from "./components/MainWrapper";
import { useLoad } from "contexts/theme";
import { Auth } from 'aws-amplify';
import axios from "axios";
import MediaUpload from "./components/MediaUpload";

const config = {
    mainColor: "#4db9aa",
    secondaryColor:'#4db9aa1a',
    lightTextColor: "#666688",
    borderColor: "rgb(234, 234, 239)",
    textColor: '#4a5360'
}

// const gray = "#f6f6f9"

const Media = ({ page, images, setImage, onCancel, open }) => {
    const { storeid } = useParams()
    const [focus, setFocus] = useState({ type: `main`, title: '', data: {} })
    const [selected, setSelected] = useState(images ? images : [])
    const { useLoading } = useLoad()
    const [data, setData] = useState({})

    const fetch = async () => {
        const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        const token = { headers: { Authorization: `Bearer ${session.accessToken.jwtToken}`, } }

        useLoading(true)
        // pagination: { size: size, number: number }
        try {
            const res = await axios.post(`https://content-service.siro.mn/image/list`, { webId: storeid, }, token)
            setData(res.data.data)
        } catch (err) {
            console.log(err, "err")
        } finally {
            useLoading(false)
        }
    };

    useEffect(() => {
        setFocus({ type: 'main' })
        if (page || open) fetch()
    }, [open])

    const handleSetSelected = (img) => {
        const selectedCopy = [...selected]
        const found = selectedCopy.find((item) => item._id === img._id)
        const index = selectedCopy.indexOf(img)
        if (found) {
            selectedCopy.splice(index, 1)
            return setSelected(selectedCopy)
        }
        selectedCopy.push(img)
        setSelected(selectedCopy)
    }

    const Details = {
        main: {
            Component: (props) => <MainWrapper {...{ ...props, setImage: setImage }} />,
            page: page,
            selected: selected,
            handleSetSelected: handleSetSelected,
            setFocus: setFocus,
            data: data,
        },
        detail: {
            Component: (props) => <Detail {...props} />,
            focus: focus,
        },
        upload: { Component: (props) => <MediaUpload {...props} /> },
        folder: { Component: (props) => <Folder {...props} /> },
        move: { Component: (props) => <Move {...props} /> }
    }

    return (
        <ThemeProvider theme={config} >
            <Container page={page}>
                {page && Details['main'].Component(Details['main'])}

                <MediaModal title={focus.title} open={focus.type !== "main" || open} onCancel={page ? () => setFocus({ type: 'main' }) : onCancel}>
                    {Details?.[focus.type]?.Component({ ...Details[focus.type], })}
                </MediaModal>

            </Container>
        </ThemeProvider>
    )
}

export default Media

const Container = styled.div`
    padding-bottom:${props=>props.page ? `70px` : `0px`};
`