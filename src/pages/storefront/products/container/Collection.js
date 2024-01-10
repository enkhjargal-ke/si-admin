// import React, { useRef, useState } from 'react';
// import styled from 'styled-components';
// import { Popover } from 'components/custom';
// import { StyledTrigger } from '../component/Styles';
// import { SlArrowDown } from 'react-icons/sl';

// const Collection = ({ value, onChange }) => {
//    const refs = useRef();
//    const [popover, setPopover] = useState(false);

//    return (
//       <SelectWithSearch>
//          <div className="label">Багц</div>
//          <Popover
//             open={popover}
//             onOpenChange={setPopover}
//             content={<SelectContainer setPopover={setPopover} width={refs?.current?.offsetWidth} onChange={onChange} />}
//          >
//             <StyledTrigger ref={refs} className="select_input">
//                {value ? value : `Багц сонгох..`}
//                <SlArrowDown />
//             </StyledTrigger>
//          </Popover>
//          <div className="add_category"></div>
//       </SelectWithSearch>
//    );
// };

// export default Collection;

// const SelectWithSearch = styled.div`
//    .label {
//       margin-bottom: 8px;
//       font-weight: ${(props) => props.theme.fontSemiBold};
//    }
//    .select_input {
//       margin-bottom: 15px;
//    }
// `;

// const category = ['Гутал', 'Хувцас', 'Гэр ахуй', 'Цахилгаан хэрэгсэл', 'Хоол, Хүнс'];

// const SelectContainer = ({ width, onChange, setPopover }) => {
//    const [search, setSearch] = useState('');
//    return (
//       <StyledSelect width={width}>
//          <div className="search_inpt">
//             <input placeholder="Хайх..." value={search} onChange={(e) => setSearch(e.target.value)} />
//          </div>
//          <div className="items">
//             {(search ? category?.filter((item) => item.toLowerCase()?.includes(search.toLowerCase())) : category)?.map((item, ind) => {
//                return (
//                   <div
//                      onClick={() => {
//                         onChange('category', item), setPopover(false);
//                      }}
//                      key={ind}
//                      className="item"
//                   >
//                      {item}
//                   </div>
//                );
//             })}
//          </div>
//       </StyledSelect>
//    );
// };

// const StyledSelect = styled.div`
//    width: ${(props) => props.width}px;
//    padding: 15px;
//    .search_inpt {
//       margin-bottom: 15px;
//       width: 100%;
//       input {
//          border: 1px solid ${(props) => props.theme.sectionBorderColor};
//          border-radius: ${(props) => props.theme.halfBorderRadius};
//          width: 100%;
//       }
//    }
//    .items {
//       .item {
//          font-size: ${(props) => props.theme.fs2};
//          padding: 10px 10px;
//          cursor: pointer;
//          border-radius: ${(props) => props.theme.halfBorderRadius};
//          &:hover {
//             background-color: ${(props) => props.theme.lightMainColor};
//          }
//       }
//    }
// `;
