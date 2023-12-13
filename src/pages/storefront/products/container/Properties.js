import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Button, Dialog, TextInput } from 'components/custom';
import { useForm } from 'react-hook-form';
import { IoAdd } from 'react-icons/io5';
import { CardTitle } from '../ProductAction';
import { StyledAdditional } from './AdditionalInfo';
import { initialAction } from 'utils/config/enums';
import { CollectionList } from 'components/svgs/advanced';
import Default from '../component/Default';

// import { v4 as uuidv4 } from 'uuid';

const Properties = () => {
   const [select, setSelect] = useState(initialAction);
   const [list, setList] = useState([]);

   return (
      <StyledProperties>
         {list.length === 0 ? (
            <Default
               title="Нэмэлт үзүүлэлтүүд"
               description="Бүтээгдэхүүний нэмэлт үзүүлэлтүүдийг оруулах"
               onClick={() => setSelect({ isOpen: true, type: 'add' })}
               icon={<CollectionList />}
               btnprops={{ sizes: 'sm' }}
            />
         ) : (
            <>
               <div className="variant_header">
                  <CardTitle className="title">Бүтээгдэхүүний үзүүлэлтүүд</CardTitle>
                  <Button onClick={() => setSelect({ isOpen: true, type: 'add' })} icon={<IoAdd />} variant="secondary" sizes="sm">
                     Үзүүлэлэлт нэмэх
                  </Button>
               </div>
               <StyledAdditional>
                  <div className="items_list">
                     {list.map((el, ind) => {
                        return (
                           <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: el })} key={ind} className="item">
                              <div className="title_item one_line">{el.key}</div>
                              <div className="description one_line">{el.label}</div>
                           </div>
                        );
                     })}
                  </div>
               </StyledAdditional>
            </>
         )}

         <Dialog title="Бүтээгдэхүүний үзүүлэлтүүд" width={500} open={select.isOpen} onCancel={() => setSelect({ isOpen: false })}>
            <AdditionAction setValue={setList} list={list} select={select} setSelect={setSelect} />
         </Dialog>
      </StyledProperties>
   );
};

export default Properties;

const StyledProperties = styled.div`
   .icons {
      svg {
         width: 100px;
         height: 100px;
      }
   }
   .variant_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-right: 25px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      .title {
         border-bottom: none;
      }
   }
`;

const AdditionAction = ({ select, setSelect, setValue, list }) => {
   const { handleSubmit, control, reset } = useForm({ mode: 'onChange', defaultValues: { key: '', label: '' } });

   useEffect(() => {
      if (select.type !== 'add') {
         reset(select.data);
      }
   }, [select.isOpen]);

   const Action = (data) => {
      setSelect({ isOpen: false });
      if (select.type === 'add') {
         setValue([...list, data]);
         return;
      }
      setValue(list.map((item) => (item.key === select.data?.key ? data : item)));
   };

   return (
      <StyledContent
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit(Action)(e);
         }}
         className="modal"
      >
         <TextInput
            control={control}
            name="key"
            rules={{
               required: 'Үзүүлэлтийн нэр',
               validate: (val) => (list.find((item) => item.key === val && item.key !== select.data?.key) ? 'Гарчиг давхцаж байна' : null),
            }}
            label="Үзүүлэлтийн нэр"
            placeholder="Үзүүлэлтийн нэр оруулах"
         />

         <TextInput
            control={control}
            name="label"
            rules={{
               required: 'Утга оруулна уу',
               validate: (val) => (list.find((item) => item.key === val && item.key !== select.data?.key) ? 'Гарчиг давхцаж байна' : null),
            }}
            label="Утга"
            placeholder="Утга..."
         />

         {/* <TextInput
            control={control}
            name="name"
            rules={{
               required: 'Гарчигаа оруулна уу',
               validate: (val) =>
                  value.find((item) => item.name === val && item.name !== select.data?.name) ? 'Гарчиг давхцаж байна' : null,
            }}
            label="Нэмэлт мэдээлэллийн гарчиг"
            placeholder="Гарчиг оруулах"
         /> */}

         <div className="footer">
            {select.type !== 'add' ? (
               <Button
                  onClick={() => (setValue(list.filter((item) => item.key !== select.data?.key)), setSelect({ isOpen: false }))}
                  variant="default"
                  type="button"
                  danger
               >
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button type="submit" className="main">
               Хадгалах123
            </Button>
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
