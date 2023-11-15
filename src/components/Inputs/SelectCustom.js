// import SelectComponent, { Option as SelectOption } from 'components/library/Select';
import React from 'react';
import { Select } from 'components/custom';
import { InputStyle } from 'utils/elements/Styles';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import styled from 'styled-components';
import { Controller } from 'react-hook-form';
// export const Option = SelectOption;

const SelectCustom = (props) => {
   return (
      <InputStyle custom={props.customStyle ?? null}>
         {props.label && (
            <div className="label">
               {props.label}
               {props?.rules?.required ? <span className="req">*</span> : ``}
            </div>
         )}
         {props.control ? (
            <Controller
               control={props.control}
               rules={props.rules}
               name={props.name}
               render={({ field, fieldState }) => (
                  <>
                     <Select
                        //  status={fieldState.error ? `error` : ``} allowClear
                        {...field}
                        {...props}
                        trigger={<Trigger value={field.value} placeholder={props.placeholder} />}
                     />
                     <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
                  </>
               )}
            />
         ) : (
            <>
               <Select
                  trigger={<Trigger value={props.value} placeholder={props.placeholder} />}
                  // status={props.error ? `error` : ``}  allowClear
                  {...props}
               />
               <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
            </>
         )}
      </InputStyle>
   );
};

export default SelectCustom;

const Trigger = ({ placeholder, value }) => {
   return (
      <StyledTrigger>
         <span>{value ?? placeholder ?? 'Сонго...'}</span>
         <MdOutlineKeyboardArrowDown />
      </StyledTrigger>
   );
};

const StyledTrigger = styled.div`
   width: 100%;
   display: flex;
   align-items: center;
   justify-content: space-between;
   border:1
   gap: 6px;
   border:1px solid ${(props) => props.theme.borderColor};
   font-size: ${(props) => props.theme.fs};
   color: ${(props) => props.theme.lightTextColor};
   // font-weight: ${(props) => props.theme.fontSemiBold};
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
