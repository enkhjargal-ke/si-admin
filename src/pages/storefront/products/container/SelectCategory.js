import React, { useState } from 'react';
import styled from 'styled-components';
import { TextInput } from 'components/custom';
import { BsCheck2 } from 'react-icons/bs';
import SelectWithSearch from 'components/custom/SelectWithSearch';
import { IoAdd, IoCloseOutline } from 'react-icons/io5';

const initial = { isOpen: false, value: '' };

const SelectCategory = ({ value, onChange }) => {
   const [addAction, setAddAction] = useState(initial);

   return (
      <StyledSelectSearch>
         <div className="label">Ангилал</div>
         <SelectWithSearch name="category" onChange={onChange} value={value} options={category} />

         
         <div className="add_category">
            {addAction.isOpen && (
               <StyledAction className="add_action">
                  <TextInput
                     sizes="sm"
                     value={addAction.value}
                     onChange={(_, value) => setAddAction({ isOpen: true, value: value })}
                     className="myinp"
                  />
                  <button className="actions" onClick={() => setAddAction(initial)}>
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
      </StyledSelectSearch>
   );
};

export default SelectCategory;

export const StyledAction = styled.div`
   .actions {
      position: relative;
      overflow: hidden;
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
      &:hover {
         opacity: 0.8;
      }
   }
   .v2 {
      background-color: ${(props) => props.theme.lightMainColor};
      &:disabled {
         cursor: not-allowed;
         background-color: ${(props) => props.theme.inputBackground};
         color: ${(props) => props.theme.lightTextColor};
      }
   }
`;

const StyledSelectSearch = styled.div`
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

const category = [{ label: 'Гутал' }, { label: 'Хувцас' }, { label: 'Гэр ахуй' }, { label: 'Цахилгаан хэрэгсэл' }, { label: 'Хоол, Хүнс' }];
