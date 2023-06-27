import React from 'react'
import { useParams, useNavigate } from "react-router-dom"
import styled from 'styled-components'
import Header from 'components/layouts/Header'
import { WrapperBox } from 'miscs/elements/Styles'
import RichText from '../components/RichText'
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import TextInput from 'components/Inputs/TextInput'
import TextArea from 'components/Inputs/TextAreaInput'
import { useForm } from 'react-hook-form'

// const TypeObject = {
//     text_short
// }

const dataInputs = [
  {
    icon: "/img/icon/text.svg",
    title: "Text",
    description: "Small or long text like title or description",
    type: "text-short",
    Component: TextInput
  },
  {
    icon: "/img/icon/text.svg",
    title: "Long Text",
    description: "Small or long text like title or description",
    type: "text-long",
    Component: TextArea
  },
  {
    icon: "/img/icon/richtext.svg",
    title: "Rich text",
    description: "A rich text editor with formatting options",
    type: "richtext",
    Component: RichText
  },
  {
    icon: "/img/icon/date.svg",
    title: "Date",
    description: "A date picker with hours, minutes and seconds",
    type: "date"
  },
  {
    icon: "/img/icon/media.svg",
    title: "Media",
    description: "Files like images, videos, etc",
    type: "media"
  },

]

const HandleContent = () => {
  const navigate = useNavigate()
  const { handle, typeid } = useParams()
  const { control, watch, formState: { isDirty }, setValue } = useForm({ defaultValues: segment.data.reduce((a, v) => ({ ...a, [v.name]: "" }), {}) })

  const state = watch()
  console.log(handle)
  console.log(typeid)

  const clickHandle = () => {
    console.log("click handle")
  }

  const setChange = (name, data) => {
    // console.log(data, "hheey")
    setValue(name, data)
  }

  console.log(state)
  // console.log(segment.data.reduce((a, v) => ({ ...a, [v.name]: ""}), {}), "=====>" )
  console.log(isDirty)

  return (
    <Container>
      <div onClick={() => navigate(-1)} className='back_head'>
        <MdOutlineKeyboardBackspace />
        Буцах
      </div>
      <Header title="Шинэ мэдээлэл оруулах" onClick={clickHandle} />
      <WrapperBox padding="25px" className='wrap_box'>
        {segment.data.map((el, ind) => {
          const Find = dataInputs.find(item => item.type === el.type)
          if (!Find) return null
          return (
            <React.Fragment key={ind} >
              {
                el.type === "richtext"
                  ? <Find.Component setChange={setChange} label={el.name} name={el.name} />
                  : <div className='rows'><Find.Component rules={{ required: false }} label={el.name} name={el.name} control={control} /></div> 
              }
            </React.Fragment >
          )
        })}
        {segment.data.map((el, ind) => {
          const Find = dataInputs.find(item => item.type === el.type)
          if (!Find) return null
          return (
            <React.Fragment key={ind} >
              {
                el.type === "richtext"
                  ? <></>
                  : <div className='rows'><Find.Component rules={{ required: false }} label={el.name} name={el.name} control={control} /></div> 
              }
            </React.Fragment >
          )
        })}
      </WrapperBox>

    </Container>
  )
}

export default HandleContent

const Container = styled.div`
  .wrap_box{
    display:flex;
    flex-wrap:wrap;
    gap:25px;
    .rows{
      width:calc( 50% - 25px);
    }
  }
  .back_head{
    padding-top:15px;
    display:flex;
    align-items:center;
    gap:10px;
    color:${props=>props.theme.mainColor};
    cursor:pointer;
    &:hover{
      opacity:0.8;
    }
    svg{
      font-size:25px;
    }
    font-size:15px;
    font-weight:500;
  }
`

const segment = {
  parent_id: "3333",
  id: "1",
  name: "heeey2222",
  data: [
    {
      "type": "text-short",
      "name": "title"
    },
    {
      "type": "text-long",
      "name": "description"
    },
    {
      "type": "text-long",
      "name": "description33"
    },
    {
      "type": "richtext",
      "name": "bodyCont"
    }
  ]
}