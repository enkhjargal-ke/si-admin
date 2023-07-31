import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import CheckboxComponent from 'components/library/Checkbox';
import { IoIosArrowDown } from 'react-icons/io';
import request from 'miscs/request';
import { useMutation } from '@tanstack/react-query';
import { BiSearchAlt } from 'react-icons/bi';

const TableMiscs = ({ columns, setColumns, storeid, typeid, handleCollectionData, childData }) => {
   const [showOpen, setShowOpen] = useState(false);
   const [ search, setSearch ] = useState('')
   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/searchCd`,
            headerBody: { webId: storeid },
            body: body,
            method: 'post',
            restype: 'elastic',
         }),
   });

   const handleClickOutside = (e) => {
      if (
         !e.target.classList.contains('select_option') &&
         !e.target.classList.contains('selected_text') &&
         !e.target.classList.contains('custom_item') &&
         !e.target.classList.contains('ant-checkbox-input')
      ) {
         setShowOpen(false);
      }
   };

   useEffect(() => {
      document.addEventListener('mousedown', handleClickOutside);
      setShowOpen(false);
      return () => document.removeEventListener('mousedown', handleClickOutside);
   }, []);

   const onChange = (event, key) => {
      setColumns((prev) => prev.map((item) => ({ ...item, visible: key === item.key ? event.target.checked : item.visible })));
   };

   const searchHandle = (e) => {
      e.preventDefault()
      if(search.length === 0){
         handleCollectionData(childData, false)
      }else{
         handleCollectionData([], true)
         mutate({ value:search, ctIds:[typeid] }, {
            onSuccess: (res) => {
               handleCollectionData(res, false)
            },
            onError: () =>{
               handleCollectionData(childData, false)
            }
            // onSettled: () => handleCollectionData(res, false),
         });
      }
   };

   const onChangeSearch = (e) =>{
      setSearch(e.target.value)
      if(e.target.value.length <= 1){
         handleCollectionData(childData, false)
      }
   }

   return (
      <TableHeader>
         <div className="filter_par">
            <form onSubmit={searchHandle} className="search_btn">
               <BiSearchAlt /> <input type='search' onChange={onChangeSearch} value={search} className="input_search" placeholder="Хайх..." />
            </form>
         </div>
         <div className="handle_par">
            <div className="column_show">
               <div onClick={() => setShowOpen((prev) => !prev)} className="input_item">
                  <span>Сонгогдсон-{columns.filter((item) => item.visible)?.length}</span> <IoIosArrowDown />
               </div>
               {showOpen && (
                  <div className="select_option">
                     {columns?.map((item, ind) => {
                        return (
                           <label key={ind} htmlFor={ind} className="selected_text">
                              <CheckboxComponent checked={item.visible} onChange={(e) => onChange(e, item.key)} id={ind} size="large" />{' '}
                              <div className="one_line custom_item">{item.title}</div>{' '}
                           </label>
                        );
                     })}
                  </div>
               )}
            </div>
         </div>
      </TableHeader>
   );
};

export default TableMiscs;

const TableHeader = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   margin-bottom: 15px;
   .filter_par {
      .search_btn {
         width: 240px;
         position: relative;
         .input_search {
            width: 100%;
            padding: 8px 10px 8px 40px;
            border: none;
            border-radius: 5px;
            box-shadow: 0px 0px 10px -8px;
            background-color:${props=>props.theme.boxBackground};
            color:${props=>props.theme.lightTextColor};
         }
         svg {
            font-size: 20px;
            position: absolute;
            top: 50%;
            left: 10px;
            transform: translate(0%, -50%);
         }
      }
   }
   .handle_par {
      .column_show {
         position: relative;
         .input_item {
            user-select: none;
            display: flex;
            gap: 15px;
            background-color: ${(props) => props.theme.boxBackground};
            padding: 7px 15px;
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            svg {
               font-size: 15px;
            }
         }

         .select_option {
            position: absolute;
            z-index: 10;
            margin-top: 3px;
            top: 100%;
            left: 0;
            width: 100%;
            border-radius: 5px;
            padding: 5px;
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            background: ${(props) => props.theme.boxBackground};
            .selected_text {
               cursor: pointer;
               padding: 10px;
               display: flex;
               align-items: center;
               gap: 15px;
               font-weight: 600;
               .ant-checkbox-inner,
               .ant-checkbox-input {
                  transform: scale(1.2);
               }
               &:hover {
                  background: ${(props) => props.theme.lightMainColor};
               }
            }
         }
      }
      .column_show_active {
         border: 2px solid ${(props) => props.theme.mainColor};
      }
   }
`;
