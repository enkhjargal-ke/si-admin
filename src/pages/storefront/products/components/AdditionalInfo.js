import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { IoAdd } from 'react-icons/io5';
import { Dialog, TextInput } from 'components/custom';
import ButtonComponent from 'components/library/Button';
import RichText from 'pages/storefront/content/components/RichText';
import styled from 'styled-components';
import { HtmlToText } from 'utils/CellRenders';
import { useForm, Controller } from 'react-hook-form';

const AdditionalInfo = () => {
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} });
   const [items, setItems] = useState([]);

   return (
      <StyledAdditional>
         <div className="title">Нэмэлт мэдээлэл</div>
         <div className="items_list">
            {items.map((el, ind) => {
               return (
                  <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: el })} key={ind} className="item">
                     <div className="title_item one_line">{el.title}</div>
                     <div className="description one_line">{HtmlToText(el.description)}</div>
                  </div>
               );
            })}
         </div>
         <AddTextButton onClick={() => setSelect({ isOpen: true, type: 'add' })} >
            <IoAdd /> Нэмэлт мэдээлэл нэмэх
         </AddTextButton>
         <Dialog width={640} open={select.isOpen} onCancel={() => setSelect({ isOpen: false })}>
            <AdditionAction setItems={setItems} select={select} setSelect={setSelect} />
         </Dialog>
      </StyledAdditional>
   );
};

export default AdditionalInfo;

const AdditionAction = ({ select, setSelect, setItems }) => {
   const { handleSubmit, control, reset } = useForm({ mode: 'all', defaultValues: { title: '', description: '' } });

   useEffect(() => {
      if (select.type !== 'add') {
         reset(select.data);
      }
   }, [select.isOpen]);

   const Action = (data) => {
      setSelect({ isOpen: false });
      if (select.type === 'add') {
         setItems((prev) => [...prev, { ...data, _id: uuidv4() }]);
         return;
      }

      setItems((prev) => prev.map((item) => (item._id === data._id ? data : item)));
   };

   return (
      <StyledContent onSubmit={handleSubmit(Action)} className="modal">
         <TextInput
            // controller={{
            //    control: control,
            //    name: 'title',
            //    rules: { required: 'Гарчигаа оруулна уу' },
            // }}
            control={control}
            name='title'
            rules={{ required: 'Гарчигаа оруулна уу' }}
            label="Нэмэлт мэдээлэллийн гарчиг"
            placeholder="Гарчиг оруулах"
         />
         <Controller
            control={control}
            name="description"
            render={({ field }) => {
               return <RichText width="180px" label="Тайлбар" setChange={(_, value) => field.onChange(value)} value={field.value} />;
            }}
         />
         {/* <CkEditor /> */}
         <div className="footer">
            {select.type !== 'add' && (
               <ButtonComponent
                  onClick={() => (setItems((prev) => prev.filter((item) => item._id !== select.data?._id)), setSelect({ isOpen: false }))}
                  type="text"
                  danger
               >
                  Устгах
               </ButtonComponent>
            )}
            <ButtonComponent htmlType="submit" className="main">
               Хадгалах
            </ButtonComponent>
         </div>
      </StyledContent>
   );
};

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
`;

const StyledAdditional = styled.div`
   .items_list {
      .item {
         display: grid;
         grid-template-columns: 33% 1fr;
         padding: 13px 25px;
         grid-gap: 15px;
         font-size: ${(props) => props.theme.fs3};
         color: ${(props) => props.theme.lightTextColor};
         cursor: pointer;
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
         }
      }
   }
   .title {
      font-size: ${(props) => props.theme.fs3};
      color: ${(props) => props.theme.lightTextColor};
      padding: 25px;
      padding-bottom: 15px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
  
`;


export const AddTextButton = styled.div`
  width: fit-content;
  display: flex;
  align-items: center;
  padding: 25px;
  padding-top: 15px;
  gap: 10px;
  color: ${(props) => props.theme.mainColor};
  cursor: pointer;
  font-size: ${(props) => props.theme.fs3};
  font-weight: ${(props) => props.theme.fontSemiBold};
  &:hover {
     opacity: 0.8;
  }
  svg {
     font-size: 18px;
  }
`