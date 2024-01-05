import React, { useState, useRef } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
// import { queryData } from 'miscs/request';
// import MediaIndex from 'siro-media-library';
import request from 'utils/request';
// import InputComponent from 'components/library/Input';
import { Button, TextInput } from 'components/custom';
import { Select } from 'antd';
import SelectComponent from 'components/library/Select';
// import { components } from 'react-select';

// SelectInput - 1 dehed eniig hiigeed duusga select uudiig

const SelectInp = (props) => {
   const { typeid } = useParams();
   // const [ imgModal, setImgModal ] = useState({isOpen:false, data:{}})
   const [items, setItems] = useState([]);
   const [name, setName] = useState('');
   const inputRef = useRef(null);

   const { isLoading } = useQuery({
      queryKey: ['cdcategory', props.register?.name],
      enabled: !!props.register?.name,
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCategory`,
            method: 'post',
            body: { key: props.register?.name, ctId: typeid },
         }),
      onSuccess: (resdata) => {
         setItems(resdata);
      },
   });

   const onNameChange = (_, value) => {
      setName(value);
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

   // const setImage = (img) =>{
   //    setImgModal({isOpen:false, data:img})
   // }

   // aytaihan open iig set hiine
   // const IsOpen = imgModal.isOpen ? { open:true } : { }

   // function Option({ children, ...rest }) {
   //    return (
   //       <components.Option {...rest}>
   //          <SelectOptionStyle>
   //             {children} <span className="count">{rest.data?.doc_count}</span>
   //          </SelectOptionStyle>
   //       </components.Option>
   //    );
   // }

   // const handleCreate = (inputValue) => {
   // console.log(inputValue, "--------->inputValue")
   // setIsLoading(true);
   // setTimeout(() => {
   //   const newOption = createOption(inputValue);
   //   setIsLoading(false);
   //   setOptions((prev) => [...prev, newOption]);
   //   setValue(newOption);
   // }, 1000);
   //  };

   return (
      <div>
         {/* <MediaIndex open={imgModal.isOpen} setImage={setImage} onCancel={(cond)=>setImgModal(prev=>({...prev, isOpen:cond }))} /> */}
         {/* <SelectInput
            {...props}
            isLoading={isLoading}
            options={items}
            components={{ Option }}
            width="300px"
            // placeholder={props.label}
            selectValue="key"
            selectLabel="key"
            // onCreateOption={handleCreate}
         /> */}

         <SelectComponent
            value={props.value}
            onChange={(e) => props.onChange(props?.register?.name, e)}
            allowClear
            // onClear={() => props.onChange(props?.register?.name, null)}
            // showSearch
            // size="large"
            // {...IsOpen}
            loading={isLoading}
            style={{ width: 300 }}
            placeholder={props.label}
            dropdownRender={(menu) => (
               <>
                  {/* <Divider style={{ margin: '8px 0' }} /> */}
                  <AddCategoryStyle>
                     {/* <div className='image' onClick={()=>setImgModal(prev=>({...prev, isOpen:true }))}>
                        <img src={imgModal.data?.url?imgModal.data.url:`/img/placeholder.jpeg` } alt='image' />
                     </div> */}
                     {/* <InputComponent placeholder="Нэрлэх..." ref={inputRef} value={name} onChange={onNameChange} /> */}
                     <TextInput onlyInp placeholder="Нэрлэх..." ref={inputRef} value={name} onChange={onNameChange} />
                     <Button sizes="sm" variant="default" icon={<PlusOutlined />} onClick={addItem}>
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
                        {el.key} <span className="count">{el.doc_count}</span>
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
   display: flex;
   align-items: center;
   gap: 15px;
   position: relative;
   z-index: 3;
   .image {
      min-width: 43px;
      cursor: pointer;
      img {
         width: 43px;
         height: 43px;
         border-radius: 50px;
         object-fit: cover;
      }
   }
`;

const SelectOptionStyle = styled.div`
   display: flex;
   justify-content: space-between;
   .count {
      font-size: 11px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
   }
`;
