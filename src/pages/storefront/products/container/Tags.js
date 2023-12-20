// import React, { useState } from 'react';
// import { TextInput, Popover } from 'components/custom';
// import { IoClose } from 'react-icons/io5';
// import { GrAddCircle } from 'react-icons/gr';
// import styled from 'styled-components';

// const Tags = () => {
//    const [tags, setTags] = useState([]);
//    const [value, setValue] = useState('');
//    const [open, setOpen] = useState(false);

//    const onChange = (value) => {
//       setValue(value);
//       setOpen(value.length > 1 ? true : false);
//    };


//    return (
//       <StyledTags>
//          <Popover
//             triggerWidth
//             anchor
//             open={open}
//             onOpenChange={(e) => setOpen(value ? true : e)}
//             // onOpenChange={setOpen}
//             hideArrow
//             content={<AddTagContent setValue={setValue} setOpen={setOpen} setTags={setTags} value={value} />}
//          >
//             <div className="tagaction">
//                <TextInput placeholder="Таг оруулах..." value={value} onChange={(_, value) => onChange(value)} />
//             </div>
//          </Popover>
//          <div className="tags_parent">
//             {tags.map((item, ind) => {
//                return (
//                   <div key={ind} className="tag">
//                      {item} <IoClose onClick={() => setTags((prev) => prev.filter((items) => items !== item))} />
//                   </div>
//                );
//             })}
//          </div>
//       </StyledTags>
//    );
// };

// export default Tags;

// const AddTagContent = ({ value, setTags, setOpen, setValue }) => {
//    return (
//       <StyledTagContent>
//          <div onClick={() => (setTags((prev) => [...prev, value]), setOpen(false), setValue(''))} className="add_item">
//             <span className="add">
//                <GrAddCircle /> Нэмэх
//             </span>
//             {value}
//          </div>
//       </StyledTagContent>
//    );
// };

// const StyledTagContent = styled.div`
//    padding: 10px 6px;
//    .add_item {
//       display: flex;
//       align-items: center;
//       gap: 10px;
//       cursor: pointer;
//       padding: 10px;
//       font-size: ${(props) => props.theme.fs2};
//       color: ${(props) => props.theme.lightTextColor};
//       border-radius: ${(props) => props.theme.halfBorderRadius};
//       &:hover {
//          background-color: ${(props) => props.theme.inputBackground};
//       }
//       .add {
//          display: flex;
//          align-items: center;
//          gap: 8px;
//          color: ${(props) => props.theme.textColor};
//          font-weight: ${(props) => props.theme.fontSemiBold};
//       }
//    }
// `;

// const StyledTags = styled.div`
//    .tags_parent {
//       margin-top: 10px;
//       display: flex;
//       flex-wrap: wrap;
//       gap: 9px;
//       .tag {
//          display: flex;
//          align-items: center;
//          gap: 8px;
//          border: 1px solid ${(props) => props.theme.sectionBorderColor};
//          padding: 4px 5px;
//          border-radius: ${(props) => props.theme.halfBorderRadius};
//          font-weight: ${(props) => props.theme.fontSemiBold};
//          background-color: ${(props) => props.theme.inputBackground};
//          svg {
//             color: ${(props) => props.theme.lightTextColor};
//             font-size: 14px;
//             cursor: pointer;
//             &:hover {
//                opacity: 0.7;
//             }
//          }
//       }
//    }
// `;
