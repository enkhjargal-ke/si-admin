import React from "react";
import styled from "styled-components";
import axios from "axios";
import { Auth } from 'aws-amplify';
import { useLoad } from "contexts/theme";
import { SecondaryButton, PrimaryButton } from "pages/media/components/MainWrapper"
import { useNavigate } from "react-router-dom";
import messageAlert from "miscs/MessageAlert";

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Folder = () => {
    const navigate = useNavigate()
    const { useLoading } = useLoad()
    const [data, setData] = React.useState(
        {
            "paths": [
                {
                    "path": "",
                    "order": ""
                }
            ]
        }
    )

    const change = (e) => {
        // setData(prev => ({ ...prev, path: e.target.value }))
        setData({ paths: [{ path: e.target.value, order: 1 }] })
    }

    const handleSubmit = async () => {
        const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        const token = { headers: { Authorization: `Bearer ${session.accessToken.jwtToken}`, } }
        useLoading(true)
        try {
            const res = await axios.post(`https://content-service.siro.mn/image/newFolder`, { webId: "c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840", ...data }, token)
            messageAlert("Амжилттай хадгалагдлаа")
            navigate(0)
        } catch (err) {
            messageAlert(err)
            console.log(err, "err")
        } finally {
            useLoading(false)
        }
    }

    return (
        <Container >
            <div className="main">
                <div className="body">
                    <div className="input-wrap">
                        <label>Хавтасны нэр</label>
                        <input type="text" name="path" onChange={change} required />
                    </div>
                    <div className="input-wrap">
                        <label>Хавтасны байршил</label>
                        <select>
                            <option selected>Media Library</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="footer">
                <SecondaryButton >Цуцлах</SecondaryButton>
                <PrimaryButton onClick={() => handleSubmit()}>Үүсгэх</PrimaryButton>
            </div>
        </Container>
    )
}

export default Folder

const Container = styled.div`
    .body{
        display: flex;
        padding: 30px;
        align-items: center;
        gap: 15px;
        .checkbox-wrap{
            
        }
        .input-wrap{
            width: calc((100% - 15px) / 2);
            input, select{
                width: 100%;
                border-radius: 4px;
                border: 1px solid ${borderColor};
                margin-top:8px;
                &:focus{
                    outline: none;
                }
            }
            label{
                color:${lightTextColor};
                font-weight:500;
            }
        }
    }
`