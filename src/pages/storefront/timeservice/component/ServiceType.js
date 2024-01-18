import { SelectInput } from 'components/custom';
import React from 'react';
import { styled } from 'styled-components';
const initial = Object.freeze([
   { value: 'appointment', label: 'appointment' },
   { value: 'event', label: 'event' },
   { value: 'course', label: 'course' },
   { value: 'rental', label: 'rental' },
   { value: 'class', label: 'class' },
   { value: 'other', label: 'other' },
]);

const ServiceType = ({ control }) => {
   return (
      <StyledContainer>
         <SelectInput
            name="type"
            options={initial}
            rules={{ required: 'Үйлчилгээний төрөл сонгоно уу' }}
            control={control}
            placeholder="Үйлчилгээний төрөл сонгоно уу"
            selectValue="value"
            selectLabel="label"
         />
      </StyledContainer>
   );
};

export default ServiceType;
const StyledContainer = styled.div`
   padding: 24px;
`;
