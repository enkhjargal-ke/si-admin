import React, { useEffect } from 'react'
import { useParams, useNavigate } from "react-router-dom"
import styled from 'styled-components'
import Header from 'components/layouts/Header'
// import { useLoad } from 'contexts/theme'
import { usePrompt } from 'miscs/useBlocker'
import { WrapperBox } from 'miscs/elements/Styles'
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'miscs/request'
import { queryClient } from "index"
import DynamicInputs from 'miscs/DynamicInputs'
import messageAlert from "miscs/MessageAlert";

import { useForm } from 'react-hook-form'

const addType = (data, field) => {
  const object = data[0]?._source?.model?.reduce((a, v) => ({ ...a, [v.label]: v.type }), {})
  return object[field]
}

const changed = (defaults) => {
    if(JSON.stringify({...defaults.__default, __default: defaults.__default }) === JSON.stringify(defaults)){
        return false
    }else{
        return true
    }
}

const defaultVal = (state, label) =>{
  if(state?.__default && state?.__default[label]){
    return state?.__default[label]
  }else{
    return ""
  }
}

const HandleContent = () => {
  const navigate = useNavigate()
  const { handle, typeid, storeid } = useParams()
  const { isLoading, mutate } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.elasticsearch, url: `/collection/createCollectionData`, body: body, method: "post", restype: "elastic" }) })
  const { data, isFetched } = useQuery(
    {
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/getCollection`, method: "post", body: { webId: storeid, _id: typeid }, restype: "elastic" })
    }
  )

  const { register, watch, formState: { errors }, setValue, reset } = useForm()

  const { data:collcectionData, isFetched:dataFetched } = useQuery(
    {
      queryKey: ['collectiondata', handle],
      enabled: handle !== "create" && isFetched,
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/getCollectionData`, method: "post", body: { webId: storeid, collectionId: typeid, _id: handle }, restype: "elastic" })
    }
  )
  const state = watch()

  useEffect(() => {
    if(Array.isArray(collcectionData) && collcectionData?.length > 0){
      let object = {}

      if (Array.isArray(collcectionData[0]?._source?.data)) {
        collcectionData[0]?._source?.data.forEach(el => object[el.label] = el.values[el.type])
      }

      let newObj = { ...object} 

      reset({...newObj , __default: structuredClone(newObj)})

    }else{
      reset(data?.length > 0 ? data[0]?._source?.model?.reduce((a, v) => ({ ...a, [v.label]: "" }), {}) : {})
    }
  
  }, [dataFetched, handle])


  const clickHandle = () => {
    // useLoad(true)
    mutate(
      {
        webId: storeid,
        collectionId: typeid,
        data: Object.keys(state).filter(item=> item !== "__default").map((item, i) => ({ label: item, order: i + 1, type: addType(data, item), values: { [addType(data, item)]: state[item] } }))
      },
      {
        onSuccess: () => {
          // useLoad(false)
          messageAlert("Амжилттай хадгалагдлаа");
          queryClient.refetchQueries({ queryKey: ['collectiondata', typeid] })
          navigate(`/webspaces/${storeid}/content-manager/${typeid}`)
        },
      }
    )
  }

  const setChange = (name, data) => {
    setValue(name, data)
  }

  usePrompt( 'Мэдээллээ хадаглана уу!', changed(state) );

  // console.log(, "changed(state)")

  return (
    <Container>
      <div onClick={() => navigate(-1)} className='back_head'><MdOutlineKeyboardBackspace /> Буцах</div>
      <Header title="Шинэ мэдээлэл оруулах" onClick={clickHandle} />
      {/* <span>{data[0]?.name}</span> */}
      <WrapperBox padding="25px" className='wrap_box'>
        {data?.length > 0 && data[0]?._source?.model.map((el, ind) => {
          const Find = Object.keys(DynamicInputs).find(item => DynamicInputs[item].type === el.type)
          console.log(Find, "heeey")
          if (!Find) return null
          const Final = DynamicInputs[Find]
          return (
            <React.Fragment key={ind} >
              {
                el.type === "richtext"
                  ? <Final.Component value={defaultVal(state, el.label)} setChange={setChange} label={el.label} name={el.label} />
                  : <div className='rows'>
                    <Final.Component
                      register={register(el.label, { required: false })}
                      onChange={setChange}
                      label={el.label}
                      error={errors[el.label]}
                      value={state[el.label]}
                      // defaultValue={el.type === "date"  ? state[el.label]}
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