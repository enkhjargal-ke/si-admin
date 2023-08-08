import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import CheckboxComponent from 'components/library/Checkbox';
import { IoIosArrowDown } from 'react-icons/io';
import request from 'miscs/request';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BiSearchAlt, BiFilter } from 'react-icons/bi';
import { Popover, Select } from 'antd';
import SelectComponent from 'components/library/Select';
import DateInput from 'components/Inputs/DateInput';
import ButtonComponent from 'components/library/Button';

const filterType = [
   {
      key: 'eq',
      label: 'Тэнцүү',
   },
   {
      key: 'lte',
      label: 'Үүнээс доош',
   },
   {
      key: 'gte',
      label: 'Үүнээс дээш',
   },
];

const TableMiscs = ({ columns, setColumns, typeid, handleCollectionData, childData, setTableData }) => {
   const [filterBody, setFilterBody] = useState({ field: 'createdAt', type: 'date', condition: 'eq', value: null });
   const [showOpen, setShowOpen] = useState(false);
   const [search, setSearch] = useState({ active: false, value: '' });

   const { data: categoryData = [], isFetching } = useQuery({
      queryKey: ['cdcategory', typeid],
      enabled: filterBody.type === 'category',
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/listCategory`,
            method: 'post',
            body: { key: filterBody.field, ctId: typeid },
            restype: 'elastic',
         }),
   });

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/searchCd`,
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
      e.preventDefault();
      if (search.value.length === 0) {
         handleCollectionData(childData, false);
      } else {
         // handleCollectionData([], true)
         mutate(
            { value: search.value, ctIds: [typeid] },
            {
               onSuccess: (res) => {
                  handleCollectionData({ ...res, pagination: childData.pagination }, false);
               },
               onError: () => {
                  handleCollectionData(childData, false);
               },
               // onSettled: () => handleCollectionData(res, false),
            }
         );
      }
   };

   const onChangeSearch = (e) => {
      setSearch({ active: true, value: e.target.value });
      if (e.target.value.length <= 1) {
         handleCollectionData(childData, false);
      }
   };

   const onBlur = () => {
      if (search.value === '') {
         setSearch({ active: false, value: '' });
         handleCollectionData(childData, false);
      }
   };

   const onChangeFilters = (name, value, type) => {
      setFilterBody((prev) => ({ ...prev, condition:type==="category"?`eq`:prev.condition, type: type, [name]: value, value:null }));
   };

   const onChangeValue = (_, value, type) => {
      setFilterBody((prev) => ({ ...prev, value: type === 'date' ? value?.$d??null : value }));
   };

   const filterSubmit = () =>{
      if(filterBody.type === "category"){
         setTableData(prev=>({ ...prev, isRefetch:true, filters: [ { key:filterBody.field, type:filterBody.type, action: { values: [ filterBody.value ] } } ] }))
      }else{ //its date only
         setTableData(prev=>({ ...prev, isRefetch:true, filters: [ { field:filterBody.field, type:filterBody.type, action: { [filterBody.condition]:filterBody.value } } ] }))
      }
   }

   // filters: [ { key:"4aa48c0c-f587-4b4e-a99a-d9935e420791", type:"category", order:7,  action: {  values:['улс төр'] } } ],

   return (
      <TableHeader>
         <div className="filter_par">
            <form
               onSubmit={searchHandle}
               onClick={() => setSearch((prev) => ({ active: true, value: prev.value }))}
               className={`search_btn ${search.active ? `search_btn_active` : ``}`}
            >
               <BiSearchAlt />{' '}
               {search.active && (
                  <input
                     type="search"
                     onBlur={onBlur}
                     autoFocus
                     onChange={onChangeSearch}
                     value={search.value}
                     className="input_search"
                     placeholder="Хайх..."
                  />
               )}
            </form>
            <Popover
               placement="bottomLeft"
               content={
                  <FActionStyle>
                     <SelectComponent
                        defaultstyle={true.toString()}
                        value={filterBody.field}
                        onChange={(e, props) => onChangeFilters('field', e, props.type)}
                        style={{ width: `100%` }}
                     >
                        {columns
                           .filter((el) => el.type === 'category' || el.type === 'date')
                           .map((el, ind) => {
                              return (
                                 <Select.Option value={el.key} type={el.type} label={el.title} key={ind}>
                                    {el.title}
                                 </Select.Option>
                              );
                           })}
                     </SelectComponent>

                     <SelectComponent
                        defaultstyle={true.toString()}
                        value={filterBody.condition}
                        onChange={(e) => onChangeFilters('condition', e, 'date')}
                        style={{ width: `100%` }}
                     >
                        {filterType.filter(item=>filterBody.type!== "category"?item:item.key==="eq").map((el, ind) => {
                           return (
                              <Select.Option value={el.key} label={el.label} key={ind}>
                                 {el.label}
                              </Select.Option>
                           );
                        })}
                     </SelectComponent>

                     {filterBody.type === 'date' ? (
                        <DateInput value={filterBody.value} onChange={onChangeValue} register={{ name: filterBody.field }} type="date" />
                     ) : (
                        <SelectComponent
                           defaultstyle={true.toString()}
                           loading={isFetching}
                           value={filterBody.value}
                           onChange={(e) => onChangeValue(filterBody.field, e, 'category')}
                           style={{ width: `100%` }}
                        >
                           {categoryData.map((el, ind) => {
                              return (
                                 <Select.Option value={el.key} label={el.key} key={ind}>
                                    {el.label}
                                 </Select.Option>
                              );
                           })}
                        </SelectComponent>
                     )}

                     <ButtonComponent onClick={filterSubmit}>Шүүх</ButtonComponent>
                  </FActionStyle>
               }
               trigger="click"
            >
               <div className="filter">
                  <BiFilter /> Ангилах
               </div>
            </Popover>
         </div>
         <div className="handle_par">
            <div className="column_show">
               <div onClick={() => setShowOpen((prev) => !prev)} className="input_item">
                  <span>Сонгогдсон {columns.filter((item) => item.visible)?.length}</span> <IoIosArrowDown />
               </div>
               {showOpen && (
                  <div className="select_option">
                     {columns?.map((item, ind) => {
                        return (
                           <label key={ind} htmlFor={ind} className="selected_text">
                              <CheckboxComponent checked={item.visible} onChange={(e) => onChange(e, item.key)} id={ind} size="large" />
                              {''}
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

const FActionStyle = styled.div`
   width: 230px;
   padding: 5px;
   display: flex;
   flex-direction: column;
   gap: 14px;
`;

const TableHeader = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   margin-bottom: 15px;
   .filter_par {
      display:flex;
      align-items:center;
      gap:15px;
      .filter{
         border: none;
         border-radius: 5px;
         box-shadow: 0px 0px 10px -8px;
         background-color:${(props) => props.theme.boxBackground};
         color:${(props) => props.theme.lightTextColor}
         cursor:pointer;
         padding: 5px 15px;
         font-weight:600;
         display:flex;
         align-items:center;
         gap:10px;
         cursor:pointer;
         &:hover{
            opacity:0.8;
         }
         svg{
            font-size:19px;
         }
      }
      .search_btn {
         width: 40px;
         position: relative;
         background-color:${(props) => props.theme.boxBackground};
         cursor:pointer;
         transition:all 0.3s ease;
         padding:15px;
         border-radius: 5px;
         .input_search {
            width: 100%;
            transition:all 0.3s ease;
            border: none;
            border-radius: 5px;
            box-shadow: 0px 0px 10px -8px;
            background-color:${(props) => props.theme.boxBackground};
            color:${(props) => props.theme.lightTextColor};
         }
         svg {
            font-size: 20px;
            position: absolute;
            top: 50%;
            left: 10px;
            transform: translate(0%, -50%);
         }
      }
      .search_btn_active{
         width: 240px;
         padding:0px;
         border-radius: 0px;
         .input_search{
            padding: 8px 10px 8px 40px;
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
