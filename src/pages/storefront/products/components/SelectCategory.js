import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import PopoverComponent from 'components/custom/Popover';
import { StyledTrigger } from '../ProductAction';
import TextInput from 'components/custom/TextInput';
import { SlArrowDown } from 'react-icons/sl';
import { BsCheck2 } from 'react-icons/bs';
import { IoAdd, IoCloseOutline } from 'react-icons/io5';

const initial = { isOpen: false, value: '' };

const SelectCategory = ({ value, onChange }) => {
   const [addAction, setAddAction] = useState(initial);
   const refs = useRef();
   const [popover, setPopover] = useState(false);

   return (
      <SelectWithSearch>
         <div className="label">Ангилал</div>
         <PopoverComponent
            open={popover}
            onOpenChange={setPopover}
            content={<SelectContainer setPopover={setPopover} width={refs?.current?.offsetWidth} onChange={onChange} />}
         >
            <StyledTrigger ref={refs} className="select_input">
               {value ? value : `Ангилал сонгох..`}
               <SlArrowDown />
            </StyledTrigger>
         </PopoverComponent>
         <div className="add_category">
            {addAction.isOpen && (
               <StyledAction className="add_action">
                  <TextInput
                     sizes="sm"
                     value={addAction.value}
                     onChange={(_, value) => setAddAction({ isOpen: true, value: value })}
                     className="myinp"
                  />
                  <button className='actions' onClick={() => setAddAction(initial)}>
                     <IoCloseOutline />
                  </button>
                  <button disabled={!addAction.value} className="actions v2">
                     <BsCheck2 />
                  </button>
               </StyledAction>
            )}
            <div onClick={() => setAddAction({ isOpen: true, value: '' })} className="add_btn">
               <IoAdd /> Ангилал нэмэх
            </div>
         </div>
      </SelectWithSearch>
   );
};

export default SelectCategory;

export const StyledAction = styled.div`
   .actions{
      position:relative;
      overflow:hidden;
      border-radius: 500px;
      width: 29px;
      height: 29px;
      padding: 0px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.boxBackground};
      color: ${(props) => props.theme.mainColor};
      svg {
         font-size: 16px;
      }
      &:hover{
         opacity:0.8;
      }
   }
   .v2 {
      background-color: ${(props) => props.theme.lightMainColor};
      &:disabled{
         cursor:not-allowed;
         background-color: ${(props) => props.theme.inputBackground};
         color:${(props) => props.theme.lightTextColor};
      }
   }
`

const SelectWithSearch = styled.div`
   .label {
      margin-bottom: 8px;
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .select_input {
      margin-bottom: 10px;
   }
   .add_category {
      .add_action {
         margin-bottom: 10px;
         display: flex;
         align-items: center;
         gap: 12px;
         .myinp {
            flex-grow: 1;
         }
         
      }
      .add_btn {
         display: flex;
         align-items: center;
         gap: 10px;
         color: ${(props) => props.theme.mainColor};
         cursor: pointer;
         &:hover {
            opacity: 0.8;
         }
         svg {
            font-size: 16px;
         }
      }
   }
`;

const category = ['Гутал', 'Хувцас', 'Гэр ахуй', 'Цахилгаан хэрэгсэл', 'Хоол, Хүнс'];

const SelectContainer = ({ width, onChange, setPopover }) => {
   const [search, setSearch] = useState('');
   return (
      <StyledSelect width={width}>
         <div className="search_inpt">
            <input placeholder="Хайх..." value={search} onChange={(e) => setSearch(e.target.value)} />
         </div>
         <div className="items">
            {(search ? category?.filter((item) => item.toLowerCase()?.includes(search.toLowerCase())) : category)?.map((item, ind) => {
               return (
                  <div
                     onClick={() => {
                        onChange('category', item), setPopover(false);
                     }}
                     key={ind}
                     className="item"
                  >
                     {item}
                  </div>
               );
            })}
         </div>
      </StyledSelect>
   );
};

const StyledSelect = styled.div`
   width: ${(props) => props.width}px;
   padding: 15px;
   .search_inpt {
      margin-bottom: 15px;
      width: 100%;
      input {
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         width: 100%;
      }
   }
   .items {
      .item {
         font-size: ${(props) => props.theme.fs2};
         padding: 10px 10px;
         cursor: pointer;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         &:hover {
            background-color: ${(props) => props.theme.lightMainColor};
         }
      }
   }
`;
