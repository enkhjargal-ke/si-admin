import React from 'react';
import { useController } from 'react-hook-form';
import { styled } from 'styled-components';

const ServiceOptions = ({ name, control }) => {
   const { field } = useController({ name: 'service_options', defaultValue: [], control });

   return <ServiceOptionsC></ServiceOptionsC>;
};

export default ServiceOptions;
const ServiceOptionsC = styled.form`
   padding: 24px;
`;
