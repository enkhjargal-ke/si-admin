import React, { useState } from 'react'
import { useParams, useNavigate } from "react-router-dom"
import styled from 'styled-components'
import Header from 'components/layouts/Header'
import { WrapperBox } from 'miscs/elements/Styles'
import RichText from '../components/RichText'
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'miscs/request'
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import TextInput from 'components/Inputs/TextInput'
import DateInput from 'components/Inputs/DateInput'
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
    type: "date",
    Component: DateInput
  },
  {
    icon: "/img/icon/media.svg",
    title: "Media",
    description: "Files like images, videos, etc",
    type: "media",
    Component: DateInput
  },

]



const HandleContent = () => {
  const navigate = useNavigate()
  const { handle, typeid, storeid } = useParams()
  const { mutate } = useMutation({ mutationFn: (body) => request({ url: `test${handle !== "create"? `/${handle}` : ``}`, method: handle !== "create" ? "put" : "post", body: body }) })
  const { isLoading, isFetched, data = {} } = useQuery( { queryKey: ['test', typeid], queryFn:  () => request({ url: `test?web_id=${storeid}&id=${typeid}` }) } )
  const { control, watch, formState: { isDirty }, setValue } = useForm({ defaultValues: data?.data?.reduce((a, v) => ({ ...a, [v.name]: "" }), {}) })

  const state = watch()

  const clickHandle = () => {
    console.log(state)
    mutate({ data:state, parent_id: typeid, web_id: storeid, name:"test" },
        {
            onSuccess: (data) => {
                messageAlert("Амжилттай хадгалагдлаа");
                queryClient.refetchQueries({ queryKey: ['test', typeid] })
                console.log(data, " data ------------->")
                // navigate(`/webspaces/${storeid}/collectiontype/${data?.id}`)
            },
        }
    )
}

  const setChange = (name, data) => {
    console.log("anme", name)
    console.log("data", data)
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
        {data?.data?.map((el, ind) => {
          const Find = dataInputs.find(item => item.type === el.type)
          if (!Find) return null
          return (
            <React.Fragment key={ind} >
              {
                el.type === "richtext"
                  ? <Find.Component setChange={setChange} label={el.name} name={el.name} />
                  : <div className='rows'>
                    <Find.Component
                      rules={{ required: false }}
                      label={el.name}
                      name={el.name}
                      defaultValue={el.type === "date"? null : state[el.name]}
                      control={control}
                    />
                  </div>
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
    color:${props => props.theme.mainColor};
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
    },
    {
      "type": "date",
      "name": "odorognoo"
    }
  ]
}