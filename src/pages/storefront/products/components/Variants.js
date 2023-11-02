import React, { useState } from 'react';
import { Variant } from 'components/svgs/advanced';
import { useForm } from 'react-hook-form';
import TextInputCustom from 'components/custom/TextInput';
import ButtonComponent from 'components/library/Button';
import { IoAddSharp } from 'react-icons/io5';
import styled from 'styled-components';
import DialogCustom from 'components/custom/Dialog';

const Variants = () => {
   const [action, setAction] = useState({ isOpen: false });

   return (
      <StyledVariant>
         <div className="default_paremt">
            <div className="maininfo">
               <div className="title">Бүтээгдэхүүний сонголт</div>
               <div className="description">
                  Хэрэв таны бүтээгдэхүүн өөр өөр төрөлийн хэмжээ, өнгө болон материалтай бол энд дарж нэмнэ үү
               </div>
               <div className="button">
                  <ButtonComponent onClick={() => setAction({ isOpen: true })}>
                     <IoAddSharp /> Сонголт нэмэх
                  </ButtonComponent>
               </div>
            </div>
            <div className="icons">
               <Variant />
            </div>
         </div>

         <DialogCustom
            open={action.isOpen}
            onCancel={(e) => setAction({ isOpen: e })}
            // width={500}
         >
            <VariantAction />
         </DialogCustom>
      </StyledVariant>
   );
};

export default Variants;

const initial = { name: '' };

const VariantAction = () => {
   const { setValue, register, formState: { errors } } = useForm({ mode: 'all', defaultValues: initial });

   return (
      <StyledVariantAction>
         <div className="row">
            <TextInputCustom
               {...register('name', { required: "Утга оруулна уу" })}
               error={errors.name}
               onChange={setValue}
               label="Бүтээгдэхүүний нэр"
               placeholder="Нэр нэмэх"
            />
         </div>
      </StyledVariantAction>
   );
};

const StyledVariantAction = styled.div``;

const StyledVariant = styled.div`
   .default_paremt {
      display: grid;
      grid-template-columns: 73% 1fr;
      .icons {
         display: grid;
         place-items: center;
      }
      .maininfo {
         display: flex;
         flex-direction: column;
         .title {
            font-size: ${(props) => props.theme.fs5};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 8px;
         }
         .description {
            font-size: ${(props) => props.theme.fs3};
            color: ${(props) => props.theme.lightTextColor};
            line-height: 20px;
         }
         .button {
            margin-top: auto;
            button {
               display: flex;
               align-items: center;
               gap: 6px;
               svg {
                  font-size: 17px;
               }
            }
         }
      }
   }
`;
