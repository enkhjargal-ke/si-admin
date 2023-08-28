import React, { useState, useRef, useEffect } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { LabelStyle } from './RichText';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
// import { queryData } from 'miscs/request';
import MediaIndex from 'siro-media-library';
import request from 'miscs/request';
import SelectComponent from 'components/library/Select';
import InputComponent from 'components/library/Input';
import { Button, Select } from 'antd';
import styled from 'styled-components';

const SelectInp = (props) => {
   const { typeid } = useParams();
   const [ imgModal, setImgModal ] = useState({isOpen:false, data:{}})
   const [items, setItems] = useState([]);
   const [name, setName] = useState('');
   const inputRef = useRef(null);

   const {
      data: categoryData = [],
      isLoading,
      isSuccess,
   } = useQuery({
      queryKey: ['cdcategory', props.register?.name],
      enabled: !!props.register?.name,
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/listCategory`,
            method: 'post',
            body: { key: props.register?.name, ctId: typeid },
            restype: 'elastic',
         }),
   });

   useEffect(() => {
      if (isSuccess) {
         setItems(categoryData);
      }
   }, [isSuccess]);

   const onNameChange = (event) => {
      setName(event.target.value);
   };
   const addItem = () => {
      if (name !== '') {
         const find = items.find((item) => item.key === name);

         if (find) {
            props.onChange(props?.register?.name, name);
            setName('');
         } else {
            setItems((prev) => [...prev.filter((item) => item.added !== true), { key: name, doc_count: 0, added: true }]);
            props.onChange(props?.register?.name, name);
            setName('');
         }
      } else {
         inputRef.current?.focus();
      }
   };

   const setImage = (img) =>{
      setImgModal({isOpen:false, data:img})
   }

   // aytaihan open iig set hiine
   const IsOpen = imgModal.isOpen ? { open:true } : { }

   return (
      <div>
         <MediaIndex open={imgModal.isOpen} setImage={setImage} onCancel={(cond)=>setImgModal(prev=>({...prev, isOpen:cond }))} />
         <LabelStyle>{props.label}</LabelStyle>
         <SelectComponent
            value={props.value}
            onChange={(e) => props.onChange(props?.register?.name, e)}
            allowClear
            // onClear={() => props.onChange(props?.register?.name, null)}
            // showSearch
            // size="large"
            {...IsOpen}
            loading={isLoading}
            style={{ width: 300 }}
            placeholder={props.label}
            dropdownRender={(menu) => (
               <>
                  {/* <Divider style={{ margin: '8px 0' }} /> */}
                  <AddCategoryStyle >
                     <div className='image' onClick={()=>setImgModal(prev=>({...prev, isOpen:true }))}>
                        {/* <img src="https://d3sz3sn6rfkupg.cloudfront.net/ed3cc972-e978-44b7-aeab-5b25d5fd7124/64cb121f-8bce-4b53-b800-df0ac0adc493.png" alt='iamges' /> */}
                        <img src={imgModal.data?.url?imgModal.data.url:`/img/placeholder.jpeg` } alt='image' />
                     </div>
                     <InputComponent placeholder="Нэрлэх..." ref={inputRef} value={name} onChange={onNameChange} />
                     <Button type="default" icon={<PlusOutlined />} onClick={addItem}>
                        Нэмэх
                     </Button>
                  </AddCategoryStyle>
                  {menu}
               </>
            )}
         >
            {items.map((el, ind) => {
               return (
                  <Select.Option value={el.key} label={el.key} key={ind}>
                     <SelectOptionStyle>
                        {el.key} <span className='count'>{el.doc_count}</span>
                     </SelectOptionStyle>
                  </Select.Option>
               );
            })}
         </SelectComponent>
      </div>
   );
};

export default SelectInp;

const AddCategoryStyle = styled.div`
   padding: 12px 4px;
   display:flex;
   align-items:center;
   gap:15px;
   
   .image{
      min-width:43px;
      cursor:pointer;
      img {
         width:43px;
         height:43px;
         border-radius:50px;
         object-fit:cover;
      }
   }
`

const SelectOptionStyle = styled.div`
    display:flex;
    justify-content: space-between;
    .count{
        font-size:11px;
        font-weight:500;
        color:${props=>props.theme.lightTextColor};
    }
`;
