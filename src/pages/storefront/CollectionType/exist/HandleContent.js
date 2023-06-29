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
    type: "text",
    Component: TextInput
  },
  // {
  //   icon: "/img/icon/text.svg",
  //   title: "Long Text",
  //   description: "Small or long text like title or description",
  //   type: "text-long",
  //   Component: TextArea
  // },
  {
    icon: "/img/icon/richtext.svg",
    title: "Rich text",
    description: "A rich text editor with formatting options",
    type: "richtext",
    Component: RichText
  },
  // {
  //   icon: "/img/icon/date.svg",
  //   title: "Date",
  //   description: "A date picker with hours, minutes and seconds",
  //   type: "date",
  //   Component: DateInput
  // },
  // {
  //   icon: "/img/icon/media.svg",
  //   title: "Media",
  //   description: "Files like images, videos, etc",
  //   type: "media",
  //   Component: DateInput
  // },
]

const addType = (data, field) => {
  const object = data[0]?._source?.model?.reduce((a, v) => ({ ...a, [v.label]: v.type }), {})

  console.log(object, "my obj")

  return object[field]
}

const HandleContent = () => {
  const navigate = useNavigate()
  const { handle, typeid, storeid } = useParams()
  const { mutate } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.elasticsearch, url: `/collection/createCollectionData`, body: body, method: "post", restype: "elastic" }) })
  // const { isLoading, isFetched, data = {} } = useQuery(
  //   {
  //     queryKey: ['collectiondata', typeid],
  //     enabled: handle !== "create",
  //     queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollectionData/${handle}`, method: "post", restype: "elastic" })
  //   }
  // )

  const { data } = useQuery(
    {
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/getCollection`, method: "post", body: { webId: storeid, _id: typeid }, restype: "elastic" })
    }
  )
  const { register, watch, formState: { errors }, setValue } = useForm({ defaultValues: data?.length > 0 ? data[0]?._source?.model?.reduce((a, v) => ({ ...a, [v.label]: "" }), {}) : {} })

  const state = watch()

  const clickHandle = () => {
    mutate(
      {
        webId: storeid,
        collectionId: typeid,
        data: Object.keys(state).map((item, i) => ({ label: item, order: i + 1, type: addType(data, item), values: { [addType(data, item)]: state[item] } }))
      },
      {
        onSuccess: () => {
          messageAlert("Амжилттай хадгалагдлаа");
          queryClient.refetchQueries({ queryKey: ['collectiondata', typeid] })
          navigate(`/webspaces/${storeid}/content-manager/${typeid}`)
        },
      }
    )
  }

  // {
  //   "webId": "string",
  //   "collectionId": "string",
  //   "data": {
  //     "label": "string",
  //     "type": "text",
  //     "order": 0,
  //     "values": {
  //       "text": "string",
  //       "richtext": "string",
  //       "float": 0,
  //       "date": "2023-06-29T07:31:56.621Z"
  //     }
  //   }
  // }

  const setChange = (name, data) => {
    setValue(name, data)
  }



  return (
    <Container>
      <div onClick={() => navigate(-1)} className='back_head'>
        <MdOutlineKeyboardBackspace />
        Буцах
      </div>
      <Header title="Шинэ мэдээлэл оруулах" onClick={clickHandle} />
      <WrapperBox padding="25px" className='wrap_box'>
        {data?.length > 0 && data[0]?._source?.model.map((el, ind) => {
          const Find = dataInputs.find(item => item.type === el.type)
          if (!Find) return null
          return (
            <React.Fragment key={ind} >
              {
                el.type === "richtext"
                  ? <Find.Component setChange={setChange} label={el.label} name={el.label} />
                  : <div className='rows'>
                    <Find.Component
                      {...register(el.label, { required: false })}
                      onChange={e => setChange(e.target.name, e.target.value)}
                      label={el.label}
                      error={errors[el.label]}
                      name={el.label}
                      defaultValue={el.type === "date" ? null : state[el.label]}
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