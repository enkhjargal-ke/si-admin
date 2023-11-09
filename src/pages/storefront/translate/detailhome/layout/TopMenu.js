import React from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { BsBoxArrowLeft } from 'react-icons/bs';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { Select } from 'components/custom';

const TopMenu = ({ localRoutes }) => {
   const navigate = useNavigate();
   const { translateid } = useParams();

   const onChangeRoute = (value) => {
      return value
   };

   return (
      <Container>
         <div onClick={() => navigate(-1)} className="back_btn">
            <BsBoxArrowLeft /> Буцах
         </div>
         <div className="middle">
            <Select
               value={translateid}
               onChange={onChangeRoute}
               options={Object.keys(localRoutes)?.map((item) => ({ value: item, label: localRoutes[item]?.name }))}
               trigger={<Trigger label={localRoutes[translateid]?.name} />}
            />
         </div>
         <Select
            value={translateid}
            onChange={onChangeRoute}
            options={Object.keys(localRoutes)?.map((item) => ({ value: item, label: localRoutes[item]?.name }))}
            trigger={<Trigger label={'Англи хэл'} />}
         />
      </Container>
   );
};

export default TopMenu;

const Container = styled.div`
   height: 3.5rem;
   box-shadow: 0 2px 1px rgba(0, 0, 0, 0.05), 0 0 1px rgba(66, 71, 76, 0.45);
   background-color: ${(props) => props.theme.boxBackground};
   display: flex;
   align-items: center;
   justify-content: space-between;
   padding: 0px 20px;
   poisition: relative;
   z-index: 2;
   .back_btn {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      font-size: ${(props) => props.theme.fs2};
      padding: 5px 5px;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         font-size: 20px;
      }
   }
`;

const Trigger = ({ label }) => {
   return (
      <StyledTrigger>
         <span>{label} </span>
         <MdOutlineKeyboardArrowDown />
      </StyledTrigger>
   );
};

const StyledTrigger = styled.div`
   width: 200px;
   display: flex;
   align-items: center;
   justify-content: flex-end;
   gap: 6px;
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   padding: 8px 14px;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   cursor: pointer;

   &:hover {
      background-color: ${(props) => props.theme.inputBackground};
   }
   svg {
      font-size: 20px;
      color: ${(props) => props.theme.lightTextColor};
   }
`;
