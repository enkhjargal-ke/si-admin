import React from 'react'
import Header from 'components/layouts/Header'
import { BsArrowRight } from 'react-icons/bs'
import { WrapperBox } from 'utils/elements/Styles'
import { TextInput } from 'components/custom'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'

const initial = { loyalty_name: '', point_name: 'Бонус оноо' }

const MainConfig = ({ title }) => {
   const { handleSubmit, control } = useForm({
      defaultValues: initial,
   })

   const onSubmit = () => {
      // console.log(data, '-------<data')
   }

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <Header
            Icon={BsArrowRight}
            btntext="Үндсэн тохиргоог хадгалах"
            htmlType="submit"
            title={title}
         />
         <WrapperBox padding="0px">
            <StyledLoyalty>
               <div className="card_title">
                  <span className="title"> Лояалти хөтөлбөрийн үндсэн мэдээлэл</span>
                  <span className="description">Энэхүү мэдээлэл нь хэрэглэгч талд харагдах бөгөөд та хүссэн үедээ солих боломжтой</span>
               </div>
               <div className="row">
                  <TextInput
                     name="loyalty_name"
                     label="Лояалти хөтөлбөрийн нэр"
                     control={control}
                     rules={{
                        required: 'Форм нэр ээ оруулна уу',
                        minLength: {
                           value: 3,
                           message: 'Үсэгний урт 3-аас багагүй байх',
                        },
                        maxLength: {
                           value: 100,
                           message: 'Үсэгний урт 100-аас ихгүй байх',
                        },
                     }}
                     placeholder="Форм нэр"
                  />

                  <TextInput name="point_name" label="Бонус онооны нэр" control={control} rules={{ required: 'Онооны нэр' }} placeholder="Онооны нэр" />
               </div>
            </StyledLoyalty>
         </WrapperBox>
      </form>
   )
}

export default MainConfig

export const StyledLoyalty = styled.div`
   .row {
      display: flex;
      gap: 50px;
      padding: 25px;
   }
   .card_title {
      padding: 25px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontBold};
      }
      .description {
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
      }
   }
`
