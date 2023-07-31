import React, { useState, useRef, useEffect } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { LabelStyle } from './RichText';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
// import { queryData } from 'miscs/request';
import request from 'miscs/request';
import SelectComponent from 'components/library/Select';
import InputComponent from 'components/library/Input';
import { Space, Button, Select } from 'antd';
import styled from 'styled-components';

const SelectInp = (props) => {
   const { typeid, storeid } = useParams();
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
            headerBody: { webId: storeid },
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

   return (
      <div>
         <LabelStyle>{props.label}</LabelStyle>
         <SelectComponent
            value={props.value}
            onChange={(e) => props.onChange(props?.register?.name, e)}
            allowClear
            // onClear={() => props.onChange(props?.register?.name, null)}
            // showSearch
            // size="large"
            loading={isLoading}
            style={{ width: 300 }}
            placeholder={props.label}
            dropdownRender={(menu) => (
               <>
                  {/* <Divider style={{ margin: '8px 0' }} /> */}
                  <Space style={{ padding: '12px 4px' }}>
                     <InputComponent placeholder="Төрөл..." ref={inputRef} value={name} onChange={onNameChange} />
                     <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                        Нэмэх
                     </Button>
                  </Space>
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

const SelectOptionStyle = styled.div`
    display:flex;
    justify-content: space-between;
    .count{
        font-size:11px;
        font-weight:500;
        color:${props=>props.theme.lightTextColor};
    }
`;
