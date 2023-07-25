import React from 'react';
import styled from 'styled-components';
import Field from '../../components/Field';
import DynamicInputs from 'miscs/DynamicInputs';

const SelectComponent = ({ setTypeModal, setSelectedInp }) => {
   return (
      <Container>
         <div className="component-wrap">
            {Object.keys(DynamicInputs).map((instance, i) => (
               <div
                  onClick={() => {
                     setSelectedInp((prev) => ({ ...prev, isOpen: false, data: { type: instance } }));
                     setTypeModal(true);
                  }}
                  className="component"
                  key={i}
               >
                  <Field data={DynamicInputs[instance]} />
               </div>
            ))}
         </div>
      </Container>
   );
};

export default SelectComponent;

const Container = styled.div`
   padding: 15px 0;
   .component-wrap {
      display: flex;
      gap: ${(props) => props.theme.LayoutGap}px;
      width: 100%;
      flex-wrap: wrap;
      .component {
         width: calc((100% - ${(props) => props.theme.LayoutGap}px) / 2);
      }
   }
`;
