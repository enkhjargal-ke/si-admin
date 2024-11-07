import React, { useEffect, useState } from 'react'
import { StyledCard } from '../components/Styles'
import styled from 'styled-components'
import { Button, Tabs } from 'components/custom'
import { selectTypes, ftAssets } from '../components/SelectItems'
import { useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { MdOutlineAttachFile } from 'react-icons/md'

// import { qKey } from 'utils/config/queryKeys'

// [ pending, verified, cancelled ]
export const formStatus = [
   { key: 'pending', label: 'Хүлээгдэж буй' },
   { key: 'verified', label: 'Баталгаажсан' },
   { key: 'cancelled', label: 'Цуцлагдсан' },
]

const Detail = ({ selected, formData, setCurrentTab }) => {
   const [current, setCurrent] = useState('pending')

   useEffect(() => {
      if (!selected.fdata?.status) {
         setCurrent('pending')
         return
      }
      setCurrent(selected.fdata?.status)
   }, [selected?.fdata?.id])

   const { isLoading, mutate } = useMutation({
      mutationFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/formdata/status`,
            body: { form_data_id: selected?.fdata?.id, status: current },
            method: 'put',
         }),
      onSuccess: () => {
         setCurrentTab('list')
      },
   })

   const { mutate: downloadMutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: body.url,
            responseType: 'blob',
            fullResponse: true,
         }),
      onSuccess: (res, variables) => {
         const url = URL.createObjectURL(new Blob([res]))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', variables.url.split('/').pop())
         link.click()
      },
   })

   return (
      <Container>
         <StyledCard className="detail_card">
            <div className="title">Төлөв</div>
            <Tabs activeKey={current} items={formStatus} onChange={setCurrent} />
            <div onClick={() => setCurrentTab('list')}>
               <Button isLoading={isLoading} onClick={() => mutate()}>
                  Хадгалах
               </Button>
            </div>
         </StyledCard>

         {formData?._source?.fields?.map((item, index) => {
            return (
               <StyledCard key={index} className="detail_card">
                  <div className="title">
                     {item.label} {item.required && <span className="req">*</span>}
                  </div>
                  <div className="content_parent">
                     {selectTypes.includes(item.type) ? (
                        <div className="select_body">
                           {item.choice.map((el, index) => {
                              return (
                                 <div
                                    key={index}
                                    className={`select_items ${
                                       item.type !== 'checkbox'
                                          ? selected?.fdata[item.key]?.choiceKey === el.choiceKey
                                             ? `select_items_active`
                                             : ``
                                          : selected?.fdata[item.key]?.find((item) => item.choiceKey === el.choiceKey)
                                          ? `select_items_active`
                                          : ``
                                    }`}
                                 >
                                    {ftAssets[item.type]?.icon}
                                    <span>{el.label}</span>
                                 </div>
                              )
                           })}
                        </div>
                     ) : item.type === 'file' ? (
                        <div className="text_type file_type" onClick={() => downloadMutate({ url: selected?.fdata[item.key] })}>
                           {selected?.fdata[item.key] && <MdOutlineAttachFile />} {selected?.fdata[item.key]}
                        </div>
                     ) : (
                        // <a className="text_type file_type" target="_blank" rel="noreferrer" href={selected?.fdata[item.key]} download={item.label}>
                        //    {/* {acceptedImageTypes.includes(selected?.fdata[item.key]) ? <img src={selected?.fdata[item.key]} /> : <MdOutlineAttachFile />} */}
                        //    {selected?.fdata[item.key] && <MdOutlineAttachFile />} {selected?.fdata[item.key]}
                        // </a>
                        <div className="text_type">{selected?.fdata[item.key]}</div>
                     )}
                  </div>
               </StyledCard>
            )
         })}
      </Container>
   )
}

export default Detail

const Container = styled.div`
   display: flex;
   flex-direction: column;
   gap: 15px;
   .detail_card {
      .content_parent {
         .text_type {
            padding: 12px 0px;
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
         .file_type {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor:pointer;
            svg {
               font-size: 22px;
            }
            &:hover{
               color:blue;
            }
         }
         .select_body {
            .select_items {
               padding: 6px 0px;
               display: flex;
               align-items: center;
               gap: 15px;
               svg {
                  opacity: 0.25;
                  font-size: 25px;
               }
            }
            .select_items_active {
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
               svg {
                  opacity: 1;
                  color: ${(props) => props.theme.mainColor};
               }
            }
         }
      }
      .title {
         color: ${(props) => props.theme.textColor};
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         margin-bottom: 10px;
         .req {
            color: #d93025;
         }
      }
   }
`
