import React from 'react';
import { useAuthHook } from 'contexts/InitialWrapper';
import { useNavigate } from 'react-router-dom';
import NameLetter from './NameLetter';
import { CgProfile } from 'react-icons/cg';
import { MdOutlineLogout } from 'react-icons/md';
import styled from 'styled-components';

const UserPopUp = ({ data, setIsOpen }) => {
   let navigate = useNavigate();
   const { handleSignOut } = useAuthHook();

   const linkHandle = async ({ out }) => {
      if (!out) {
         navigate('profile');
         //  setPopover(false)
      } else {
         handleSignOut();
         // const { success } = await signOut();
         // if (success) {
         //    navigate('/signin', { replace: true });
         // }
      }
      setIsOpen(false);
   };

   return (
      <StyledUserPopUp>
         <div className="name_items">
            <NameLetter data={data} />
            <span className="name">{data?.firstName}</span>
         </div>
         <div className="menu_item">
            <div className="item" onClick={linkHandle}>
               <CgProfile /> Профайл
            </div>
            <div className="item" onClick={() => linkHandle({ out: true })}>
               <MdOutlineLogout /> Гарах
            </div>
         </div>
      </StyledUserPopUp>
   );
};

export default UserPopUp;

const StyledUserPopUp = styled.div`
   width: 300px;
   .menu_item {
      font-weight: ${(props) => props.theme.fontSemiBold};
      padding: 20px 0px;
      color: ${(props) => props.theme.lightTextColor};
      .item {
         display: flex;
         align-items: center;
         font-size: ${(props) => props.theme.fs2};
         svg {
            font-size: 19px;
         }
         gap: 12px;
         padding: 12px 20px;
         cursor: pointer;
         &:hover {
            background-color: ${(props) => props.theme.lightMainColor};
         }
      }
   }
   .name_items {
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 15px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      .name {
         font-size: ${(props) => props.theme.fs4};
      }
   }
`;
