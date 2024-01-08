import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
// import { queryData } from 'miscs/request';
// import MediaIndex from 'siro-media-library';
import request from 'utils/request';
import { SelectInput } from 'components/custom';
import { components } from 'react-select';

// SelectInput - 1 dehed eniig hiigeed duusga select uudiig

const SelectInp = (props) => {
   const { typeid } = useParams();
   const [items, setItems] = useState([]);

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

   function Option({ children, ...rest }) {
      return (
         <components.Option {...rest}>
            <SelectOptionStyle>
               {children} <span className="count">{rest.data?.doc_count}</span>
            </SelectOptionStyle>
         </components.Option>
      );
   }

   const handleCreate = (inputValue) => {
      setItems((prev) => [...prev.filter((item) => item.added !== true), { key: inputValue, doc_count: 0, added: true }]);
      props.onChange(props?.register?.name, inputValue);
   };

   return (
      <SelectInput
         {...props}
         isLoading={isLoading}
         options={items}
         components={{ Option }}
         width="300px"
         // placeholder={props.label}
         selectValue="key"
         selectLabel="key"
         onCreateOption={handleCreate}
      />
   );
};

export default SelectInp;

// const AddCategoryStyle = styled.div`
//    padding: 12px 4px;
//    display: flex;
//    align-items: center;
//    gap: 15px;
//    position: relative;
//    z-index: 3;
//    .image {
//       min-width: 43px;
//       cursor: pointer;
//       img {
//          width: 43px;
//          height: 43px;
//          border-radius: 50px;
//          object-fit: cover;
//       }
//    }
// `;

const SelectOptionStyle = styled.div`
   display: flex;
   justify-content: space-between;
   .count {
      font-size: 11px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
   }
`;
