import React, { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { ctypes } from 'utils/config/enums';
// import CheckboxComponent from 'components/library/Checkbox';
// import { IoIosArrowDown } from 'react-icons/io';
import { CgClose } from 'react-icons/cg';
import request from 'utils/request';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BiSearchAlt, BiFilter } from 'react-icons/bi';
import { Popover, Select } from 'antd';
import SelectComponent from 'components/library/Select';
import NumberInput from 'components/Inputs/NumberInput';
import DateInput from 'components/Inputs/DateInput';
import ButtonComponent from 'components/library/Button';

class filterType {
   date= [ { key: 'lte', label: 'Үүнээс доош', }, { key: 'gte', label: 'Үүнээс дээш' } ]
   other= [ { key: 'eq', label: 'Тэнцүү' } ]
   both= [ ...this.date, ...this.other ]
}

const booleanType = [
   {
      key:true,
      label: 'Тийм',
   },
   {
      key:false,
      label: 'Үгүй',
   },
]

// const initial = { field: 'createdAt', type: ctypes.date, condition: 'lte', value: null };
const initial = { field: null, type: null, condition: null, value: null };

// ooriin uusgesen date field ajillahgui baigaa
// boolean filter ni ajillahgui

// createdAt, updatedAt - iig zugeer "key" talbar deeree avah ( sort deer bas tegej ashiglana )
const TableMiscs = ({ columns,
   //  setColumns, 
   typeid, handleCollectionData, childData, setTableData, tableData, cdtable }) => {
   const filterOptions = new filterType
   const [ filterBody, setFilterBody ] = useState(initial);
   // const [showOpen, setShowOpen] = useState(false);
   const [search, setSearch] = useState({ active: false, value: '' });
   const [open, setOpen] = useState(false);

   const { data: categoryData = [], isFetching, refetch } = useQuery({
      queryKey: ['cdcategory', typeid],
      enabled: filterBody.type === ctypes.category && filterBody.field,
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCategory`,
            method: 'post',
            body: { key: filterBody.field, ctId: typeid },
         }),
   });

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/searchCd`,
            body: body,
            method: 'post',
         }),
   });

   const filteredColumns = useMemo(() =>{
      const validTypes = [ctypes.category, ctypes.date, ctypes.boolean, ctypes.float]
      return columns.filter(el=>validTypes.includes(el.type))
      // && el.visible
   },[open])

   useEffect(() =>{
      if(filterBody.value!==null) return
      const firstitem = filteredColumns?.[0]
      if(firstitem){
         setFilterBody({...initial, field: firstitem.key, type:firstitem.type, condition: filterOptions?.[firstitem.type]?.[0]?.key??filterOptions['other'][0].key })
      }else{
         setFilterBody(initial)
      }
   },[open])

   useEffect(() =>{
      // when filters change
      if(open && filterBody.type === ctypes.category){
         refetch()
      }
   },[filterBody.field])

   // const handleClickOutside = (e) => {
   //    if (
   //       !e.target.classList.contains('select_option') &&
   //       !e.target.classList.contains('selected_text') &&
   //       !e.target.classList.contains('custom_item') &&
   //       !e.target.classList.contains('ant-checkbox-input')
   //    ) {
   //       setShowOpen(false);
   //    }
   // };

   // useEffect(() => {
   //    document.addEventListener('mousedown', handleClickOutside);
   //    setShowOpen(false);
   //    return () => document.removeEventListener('mousedown', handleClickOutside);
   // }, []);

   // const onChange = (event, key) => {
   //    setColumns((prev) => prev.map((item) => ({ ...item, visible: key === item.key ? event.target.checked : item.visible })));
   // };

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
      let defaultValue = filterOptions[type !== ctypes.date?`other`:`date`]
      setFilterBody((prev) => ({
         ...prev, condition: defaultValue[0].key??null, type: type, [name]: value, value: null,
      }));
   };

   const onChangeCondition = (name, value) => {
      setFilterBody((prev) => ({ ...prev, [name]: value }));
   }

   const onChangeValue = (_, value, type) => { // only date deer type="date" ooroo butsaaj baigaa
      setFilterBody((prev) => ({ ...prev, value: type === ctypes.date ? value?.$d ?? null : value }));
   };

   const filterSubmit = () => {
      if (filterBody.field !== 'createdAt' && filterBody.field !== 'updateAt') {
         //values - depends only on category fields
         // buh type deer
         const action = {
            [filterBody.type === ctypes.category ? 'values' : filterBody.condition]:
               filterBody.type === ctypes.category ? [filterBody.value] : filterBody.value,
         };

         setTableData((prev) => ({
            ...prev,
            isRefetch: true,
            filters: [
               {
                  key: filterBody.field,
                  type: filterBody.type,
                  action: action,
               },
            ],
         }));
      } else {
         setTableData((prev) => ({
            ...prev,
            isRefetch: true,
            filters: [{ field: filterBody.field, type: filterBody.type, action: { [filterBody.condition]: filterBody.value } }],
         }));
         //its date only
      }
      setOpen(false);
   };

   const typeComp = {
      [ctypes.date]: (
         <DateInput value={filterBody.value} onChange={onChangeValue} register={{ name: filterBody.field }} type={ctypes.date} />
      ),
      [ctypes.category]: (
         <SelectComponent
            defaultstyle={true.toString()}
            loading={isFetching}
            value={filterBody.value}
            onChange={(e) => onChangeValue(filterBody.field, e)}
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
      ),
      [ctypes.boolean]: (
         <SelectComponent
            defaultstyle={true.toString()}
            value={filterBody.value}
            onChange={(e) => onChangeValue(filterBody.field, e)}
            style={{ width: `100%` }}
         >
            {booleanType.map((el, ind) => {
               return <Select.Option value={el.key} label={el.label} key={ind}>{el.label}</Select.Option>
            })}
         </SelectComponent>
      ),
      [ctypes.float]: (
         <NumberInput
            value={filterBody.value}
            register={{ name: filterBody.field }} 
            onChange={(name, value) => onChangeValue(name, value)}
            style={{ width: `100%` }}
         />
      ),
   };

   // console.log(typeComp, "----->")
   //boolean, number 2 nem && number field deer nemeed text yvuul
   return (
      <TableHeader>
         <div className="filter_par">
            {cdtable && <form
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
            </form>}
            {cdtable && <Popover
               open={open}
               onOpenChange={(e) => setOpen(e)}
               trigger="click"
               placement="bottomLeft"
               content={
                  <FActionStyle>
                     <SelectComponent
                        defaultstyle={true.toString()}
                        value={filterBody.field}
                        onChange={(e, props) => onChangeFilters('field', e, props.type)}
                        style={{ width: `100%` }}
                     >
                        {filteredColumns.map((el, ind) => {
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
                        onChange={(e) => onChangeCondition('condition', e)}
                        style={{ width: `100%` }}
                     >
                        {filterOptions[filterBody.type !== ctypes.date? filterBody.type === ctypes.float? `both`:`other`:`date`]
                           // .filter((item) => (filterBody.type !== ctypes.category ? item : item.key === 'eq'))
                           .map((el, ind) => {
                              return (
                                 <Select.Option value={el.key} label={el.label} key={ind}>
                                    {el.label}
                                 </Select.Option>
                              );
                        })}
                     </SelectComponent>

                     {typeComp[filterBody.type]}

                     <ButtonComponent disabled={filterBody.value===null} onClick={filterSubmit}>
                        Шүүх
                     </ButtonComponent>
                  </FActionStyle>
               }
            >
               <div className="filter">
                  <BiFilter /> Ангилах
               </div>
            </Popover>}
            {tableData?.filters?.length > 0 && 
               <div className='filtered_list'>
                  <span>{columns.find((item) => item.key === filterBody.field)?.title}</span>
                  <span>{filterOptions.both.find((item) => item.key === filterBody.condition)?.label}</span>
                  <span>
                     {filterBody.type === ctypes.date
                        ? filterBody?.value?.toISOString().replace('T', ' ').replace('Z', '')
                        : filterBody.type === ctypes.boolean ? booleanType.find(item=> item.key === filterBody?.value )?.label : filterBody?.value}
                  </span>
                  <div
                     onClick={() => (setFilterBody(initial), setTableData((prev) => ({ ...prev, filters: [], isRefetch: true })))}
                     className="close_button"
                  >
                     <CgClose />
                  </div>
            </div>}
         </div>
         <div className="handle_par">
            {/* <div className="column_show">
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
            </div> */}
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
   flex-grow:1;
   display: flex;
   align-items: center;
   justify-content: space-between;
   margin-bottom: 15px;
   .filter_par {
      display:flex;
      align-items:center;
      gap:15px;
      .filtered_list{
         display:flex;
         align-items:center;
         gap:6px;
         transition:all 0.2s ease;
         background-color:${(props) => props.theme.lightMainColor};
         color:${(props) => props.theme.mainColor};
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-radius:${(props) => props.theme.halfBorderRadius};
         font-weight: ${props=>props.theme.fontBold};
         user-select:none;
         font-size:11px;
         padding:6px 10px;
         .close_button{
            cursor:pointer;
            display:flex;
            align-items:center;
            border-left:1px solid ${(props) => props.theme.sectionBorderColor};
            padding-left:10px;
            svg{
               font-size:15px;
            }
            &:hover{
               opacity:0.8;
            }
         }
      }
      .filter{
         border: none;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         box-shadow: 0px 0px 10px -8px;
         background-color:${(props) => props.theme.boxBackground};
         color:${(props) => props.theme.lightTextColor}
         cursor:pointer;
         padding: 5px 15px;
         font-weight: ${props=>props.theme.fontBold};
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
         border-radius: ${(props) => props.theme.halfBorderRadius};
         .input_search {
            width: 100%;
            transition:all 0.3s ease;
            border: none;
            border-radius: ${(props) => props.theme.halfBorderRadius};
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
            border-radius: ${(props) => props.theme.halfBorderRadius};
            font-size: 12px;
            font-weight:  ${props=>props.theme.fontBold};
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
            border-radius: ${(props) => props.theme.halfBorderRadius};
            padding: 5px;
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            background: ${(props) => props.theme.boxBackground};
            max-height:500px;
            overflow-y:scroll;
            .selected_text {
               cursor: pointer;
               padding: 10px;
               display: flex;
               align-items: center;
               gap: 15px;
               font-weight:  ${props=>props.theme.fontBold};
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
