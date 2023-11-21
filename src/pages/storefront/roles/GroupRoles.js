import React, { useState } from 'react';
import GroupBy from 'utils/GroupBy';
import CheckboxInput from 'components/Inputs/CheckboxInput';
// import CheckboxInput from 'components/library/Checkbox'
import { IoMdArrowDropdown } from 'react-icons/io';
import styled from 'styled-components';

const GroupRoles = ({ data = [], setValue, selected = [], control }) => {
   const [select, setSelect] = useState('');
   let group = GroupBy(data, 'group');

   return (
      <Container>
         {group?.keys?.map((el, ind) => {
            return (
               <div key={ind} className={`menu_item ${select === el ? `active` : ``}`}>
                  <div className="box_countainer" onClick={() => setSelect((prev) => (prev !== el ? el : ''))}>
                     <div className="text_sector">
                        <div className="title">{el}</div>
                        <div className="description">Тайлбар...</div>
                     </div>
                     <div className="right_icon">
                        {' '}
                        <IoMdArrowDropdown />
                     </div>
                  </div>

                  {select === el ? (
                     <div className="handle_container">
                        {group?.group?.[el].map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <CheckboxInput
                                    name="permission_ids"
                                    label={item.nameMon}
                                    control={control}
                                    // condition={selected?.includes(item.id) ? [...selected.filter(s=>s !== item.id)] : [...selected, item.id]}
                                    onChange={() =>
                                       setValue(
                                          'permission_ids',
                                          selected?.includes(item.id) ? [...selected.filter((s) => s !== item.id)] : [...selected, item.id],
                                          // 'permission_names',
                                          // selected?.includes(item.id) ? [...selectedname.filter((s) => s !== item.nameMon)] : [...selectedname, item.nameMon]
                                       )
                                    }
                                    // onChange={handleChange}
                                    checked={selected?.includes(item.id) ?? false}
                                    customStyle="display:flex; flex-direction:row-reverse; justify-content:flex-end; align-items:center; gap:10px; margin-bottom:10px; .label{ margin-bottom:0px;}"
                                 />
                              </div>
                           );
                        })}
                     </div>
                  ) : null}
               </div>
            );
         })}
      </Container>
   );
};

export default GroupRoles;
// {
//   "t": "g",
//   "body"; {
//     "description": {
//       ""
//     }
//   },
//   coll: []
// }
const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   width: 100%;
   padding: 15px 0px;
   .menu_item {
      padding: 15px;
      border: 1px solid transparent;
      color: ${(props) => props.theme.textColor};
      .handle_container {
         color: ${(props) => props.theme.textColor};
         padding-top: 20px;
      }
      &:hover {
         border: 1px solid ${(props) => props.theme.mainColor};
         color: ${(props) => props.theme.mainColor};
         .title {
            color: ${(props) => props.theme.mainColor} !important;
         }
      }
      :nth-child(odd) {
         background-color: rgba(0, 0, 100, 0.017);
      }
      .box_countainer {
         cursor: pointer;
         display: flex;
         justify-content: space-between;
         align-items: center;
         .text_sector {
            .title {
               font-weight: ${(props) => props.theme.fontSemiBold};
               font-size: ${(props) => props.theme.fs4};
               color: ${(props) => props.theme.textColor};
            }
         }
         .right_icon {
            background-color: rgba(0, 0, 0, 0.1);
            height: 30px;
            width: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 100px;
            svg {
               font-size: 25px;
            }
         }
      }
   }
   .active {
      border: 1px solid ${(props) => props.theme.mainColor};
      color: ${(props) => props.theme.mainColor};
      .title {
         color: ${(props) => props.theme.mainColor} !important;
      }
   }
`;
