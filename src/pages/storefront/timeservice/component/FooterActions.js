import { Button } from 'components/custom';
import React from 'react';
import { GoArrowLeft } from 'react-icons/go';
import { MdCheck } from 'react-icons/md';
import { styled } from 'styled-components';

const FooterActions = ({ cancel, submit }) => {
   return (
      <StyledActions>
         <Button
            icon={<GoArrowLeft />}
            onClick={() => {
               //   cancel({ isOpen: false });
               cancel();
            }}
            variant="secondary"
         >
            Болих
         </Button>
         <Button
            icon={<MdCheck />}
            type="submit"
            // onClick={(e) => {
            //    e.preventDefault();
            //    submit();
            //    //   handleSubmit((data) => submitField(data))(e);
            // }}
         >
            Хадгалах
         </Button>
      </StyledActions>
   );
};

export default FooterActions;
const StyledActions = styled.div`
   display: flex;
   margin-left: auto;
   margin-top: 20px;
   gap: 10px;
   justify-content: flex-end;
`;
