import React from 'react';
import styled from 'styled-components';
import {  SelectInput } from 'components/custom';
import Label from '../component/Label';
import { useController } from 'react-hook-form';

export const taglist = Object.freeze([
   { value: 'sale', label: 'sale' },
   { value: 'deal', label: 'deal' },
   { value: 'new', label: 'new' },
]);

const TagList = ({ control }) => {
   const { field } = useController({ name: 'taglist', defaultValue: [], control, rules: { required: false } });

   return (
      <StyledTagList>
         <Label title="Taglist" />
         <SelectInput value={field.value} onChange={field.onChange} options={taglist} isMulti />
      </StyledTagList>
   );
};

export default TagList;

const StyledTagList = styled.div`
   padding: 25px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`;
