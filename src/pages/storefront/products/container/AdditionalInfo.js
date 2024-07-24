import React, { useEffect, useState } from 'react'
// import { v4 as uuidv4 } from 'uuid';
// import { IoAdd } from 'react-icons/io5';
import { Dialog, TextInput, Button, TooltipComponent, ImageHolder } from 'components/custom'
import ContentImage from 'components/ImageContent'
import RichText from 'pages/storefront/content/components/RichText'
import styled from 'styled-components'
import { HtmlToText } from 'utils/CellRenders'
import { useForm, Controller } from 'react-hook-form'
import { initialAction } from 'utils/config/enums'
import AddTextButton from '../component/AddTextButton'
import ImagesAction from './ImagesAction'

const AdditionalInfo = ({ setValue, value }) => {
   const [select, setSelect] = useState(initialAction)

   return (
      <StyledAdditional>
         <div className="title">Нэмэлт мэдээлэл</div>
         <div className="items_list">
            {value?.map((el, ind) => {
               return (
                  <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: { ...el, sort: ind } })} key={ind} className="item">
                     <div className="title_item one_line">{el.name}</div>
                     <div className="description one_line">{HtmlToText(el.description)}</div>
                     <StyledImages>
                        {el.images?.length > 0 ? (
                           el.images?.slice(0, 3)?.map((item, index) => {
                              return (
                                 <TooltipComponent padding="0px" borderRadius="50%" side="bottom" sideOffset={10} width="200px" key={index} content={<ContentImage value={item} />}>
                                    <img key={index} src={item} alt="img" />
                                 </TooltipComponent>
                              )
                           })
                        ) : (
                           <img src={ImageHolder} alt="img" />
                        )}
                     </StyledImages>
                  </div>
               )
            })}
         </div>
         <AddTextButton padding="14px 25px" text="Нэмэлт мэдээлэл нэмэх" onClick={() => setSelect({ isOpen: true, type: 'add' })} />
         <Dialog title="Нэмэлт мэдээлэл" width={640} open={select.isOpen} onCancel={() => setSelect({ isOpen: false })}>
            <AdditionAction value={value} setValue={setValue} select={select} setSelect={setSelect} />
         </Dialog>
      </StyledAdditional>
   )
}

export default AdditionalInfo

const AdditionAction = ({ select, setSelect, setValue, value }) => {
   const { handleSubmit, control, reset, watch, setValue: setImageValue } = useForm({ mode: 'onChange', defaultValues: { name: '', description: '', image: '', images: [] } })
   const additionDesc = watch()

   useEffect(() => {
      if (select.type !== 'add') {
         reset(select.data)
      }
   }, [select.isOpen])

   const Action = (data) => {
      setSelect({ isOpen: false })
      if (select.type === 'add') {
         setValue([...value, { ...data, sort: value?.length ?? 0 }])
         return
      }
      setValue(value.map((item) => (item.name === select.data?.name ? data : item)))
   }

   return (
      <StyledContent
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit(Action)(e)
         }}
         className="modal"
      >
         <TextInput
            control={control}
            name="name"
            rules={{
               required: 'Гарчигаа оруулна уу',
               validate: (val) => (value.find((item) => item.name === val && item.name !== select.data?.name) ? 'Гарчиг давхцаж байна' : null),
            }}
            label="Нэмэлт мэдээлэллийн гарчиг"
            placeholder="Гарчиг оруулах"
         />
         <Controller
            control={control}
            name="description"
            render={({ field }) => {
               return <RichText width="180px" label="Тайлбар" setChange={(_, value) => field.onChange(value)} value={field.value} />
            }}
         />

         <ImagesAction onlyImages state={additionDesc} setValue={setImageValue} onChange={setImageValue} />

         {/* <CkEditor /> */}
         <div className="footer">
            {select.type !== 'add' ? (
               <Button onClick={() => (setValue(value.filter((item) => item.name !== select.data?.name)), setSelect({ isOpen: false }))} variant="default" type="button" danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button type="submit" className="main">
               Хадгалах
            </Button>
         </div>
      </StyledContent>
   )
}

const StyledContent = styled.form`
   display: flex;
   flex-direction: column;
   gap: 20px;
   .footer {
      display: flex;
      justify-content: space-between;
      .main {
         margin-left: auto;
      }
   }
`
export const StyledAdditional = styled.div`
   .items_list {
      .item {
         display: grid;
         grid-template-columns: 30% 1fr 110px;
         padding: 13px 25px;
         align-items: center;
         grid-gap: 15px;
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         cursor: pointer;
         .title_item {
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
         }
      }
   }
   .title {
      font-size: ${(props) => props.theme.fs3};
      color: ${(props) => props.theme.textColor};
      padding: 25px;
      padding-bottom: 15px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
`
const StyledImages = styled.div`
   display: flex;
   align-items: center;
   gap: 5px;
   img {
      border-radius: 50%;
      width: 30px;
      height: 30px;
      min-width: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`

// export const AddTextButton = styled.div`
//    width: fit-content;
//    display: flex;
//    align-items: center;
//    padding: 14px 25px;
//    margin-bottom: 4px 0px;
//    gap: 10px;
//    border-radius: ${(props) => props.theme.halfBorderRadius};
//    color: ${(props) => props.theme.mainColor};
//    // border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
//    width: 100%;
//    cursor: pointer;
//    font-size: ${(props) => (props.sm ? props.theme.fs2 : props.theme.fs3)};
//    &:hover {
//       opacity: 0.8;
//       background-color: ${(props) => props.theme.bgHover};
//    }
//    svg {
//       font-size: 18px;
//    }
// `;
