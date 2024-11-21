import React, { forwardRef } from 'react';
import { useId, useState } from 'react';
import styled from 'styled-components';
import { Controller } from 'react-hook-form';
import { Label, ErrorMessage } from 'components/custom';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { NumericFormat } from 'react-number-format';
// import { Currency } from 'utils/CellRenders';
// import { EyeOpenIcon, EyeNoneIcon } from '@radix-ui/react-icons'

const TextInputComponent = forwardRef(
   ({ sizes = 'md', width, field = {}, isNumeric, onChange, areaheight, additionOnChange, radiusfull, error, ...props }, ref) => {
      // field = delete field.ref
      const itemprops = {
         // width,
         ref,
         // autoComplete: isNumeric ? 'off' : 'on',
         autoComplete:'off',
         className: `input-default input-${sizes} input-status-${error ? `error` : ``}`,
         onFocus: (e) => (props.type === 'number' ? e.target.select() : ''),
         min: props.type === 'number' ? 0 : ``,
         ...{ ...field, [isNumeric ? 'getInputRef' : 'ref']: field.ref ?? ref },
         ...props,
         onChange: (e) => {
            let value = props.type === 'number' ? parseFloat(e.target.value) : e.target.value;
            if (props.type === 'number' && isNaN(value)) {
               value = '';
            }
            if (field?.onChange) {
               field?.onChange?.(value);
               additionOnChange?.(value);
               return;
            }
            onChange?.(e.target?.name, value);
         },
      };

      if (isNumeric) {
         delete itemprops.ref;
      }

      // const MIN_VAL = 0;
      // const withValueLimit = ({ floatValue }) => floatValue >= MIN_VAL || "undefined" || "";

      return (
         <InputStyle width={width} radiusfull={radiusfull ? radiusfull.toString() : ''} areaheight={areaheight}>
            {props.type === 'textarea' ? (
               <textarea {...itemprops} />
            ) : isNumeric ? (
               <NumericFormat {...itemprops} thousandSeparator={true} />
            ) : (
               <input {...itemprops} />
            )}
            {/* {error && <div className="error_message">{error?.message}</div>} */}
            <ErrorMessage error={error} />
         </InputStyle>
      );
   }
);

TextInputComponent.displayName = 'TextInputComponent';

const TextInputCustom = forwardRef(
   ({ sizes = 'md', width, tooltip, tooltipStyle, addonBefore, addonAfter, label, className, onlyInp, error, ...props }, ref) => {
      const [toggleType, setToggleType] = useState(props.type);
      const id = useId();

      const addonPadding = addonAfter ? 'right' : addonBefore ? 'left' : null;
      const inputprops = { id, width, sizes, type: toggleType };

      return (
         <TextInputStyle justinp={onlyInp ? onlyInp?.toString() : ``} className={className} addonpadding={addonPadding ?? ''}>
            <Label {...{ id, label, tooltip, tooltipStyle }} required={props?.rules?.required} />

            <StyledInputParent>
               {addonBefore ? <div className="addon addonBefore">{addonBefore}</div> : null}
               {props.control ? (
                  <Controller
                     // {...controller}
                     control={props.control}
                     rules={props.rules}
                     name={props.name}
                     render={({ field, fieldState }) => {
                        return (
                           <TextInputComponent
                              id={id}
                              additionOnChange={props.onChange}
                              field={{ ...field, value: field.value ?? '' }}
                              {...props}
                              {...inputprops}
                              error={fieldState?.error}
                              ref={field.ref}
                           />
                        );
                     }}
                  />
               ) : (
                  <TextInputComponent name={props.register?.name} {...props} {...inputprops} error={error} ref={ref} />
               )}

               {props.type === 'password' ? (
                  <div onClick={() => setToggleType((prev) => (prev === 'password' ? 'text' : 'password'))} className="password_inp">
                     {toggleType !== 'password' ? <PiEyeLight /> : <PiEyeSlashLight />}
                  </div>
               ) : null}
               {addonAfter ? <div className="addon addonAfter">{addonAfter}</div> : null}
            </StyledInputParent>
         </TextInputStyle>
      );
   }
);
TextInputCustom.displayName = 'TextInputCustom';
export default TextInputCustom;

const StyledInputParent = styled.div`
   position: relative;
   .addon {
      position: absolute;
      top: 50%;
      transform: translate(0%, -50%);
      height: 100%;
      // width: 35px;
      min-width: 35px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      svg {
         font-size: 18px;
         color: ${(props) => props.theme.mainColor};
      }
   }
   .addonAfter {
      right: 7px;
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .addonBefore {
      left: 7px;
   }
   .password_inp {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translate(0%, -50%);
      display: flex;
      padding: 5px;
      border-radius: 50px;
      cursor: pointer;
      z-index: 2;
      svg {
         color: ${(props) => props.theme.lightTextColor};
         width: 18px;
         height: 18px;
      }
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
   }
`;

export const TextInputStyle = styled.div`
   position: relative;
   margin-bottom: ${(props) => (props.justinp ? `0px` : `24px`)};
   display: flex;
   width: 100%;
   flex-direction: column;
   .input-default {
      color: ${(props) => props.theme.textColor};
      background-color: ${(props) => props.theme.boxBackground};
      padding: 8px 14px;
      ${(props) => (props.addonpadding ? `padding-${props.addonpadding}:40px;` : ``)}
   }
   .input-sm {
      font-size: ${(props) => props.theme.fs};
      height: ${(props) => props.theme.heightSm}px;
      .custom_select__control,
      .custom_select__value-container,
      .custom_select__indicators {
         font-size: ${(props) => props.theme.fs};
         min-height: ${(props) => props.theme.heightSm}px;
         height: ${(props) => props.theme.heightSm}px;
      }
   }
   .rdp-button{
      &:hover{
         background-color: ${props=>props.theme.bgHover} !important;
      }
   }
   .rdp-day_selected{
      background-color: ${props=>props.theme.mainColor} !important;
   }
   .input-md {
      font-size: ${(props) => props.theme.fs2};
      height: ${(props) => props.theme.heightMd}px;
      .custom_select__control,
      .custom_select__value-container,
      .custom_select__indicators {
         font-size: ${(props) => props.theme.fs};
         height: ${(props) => props.theme.heightMd}px;
         min-height: ${(props) => props.theme.heightMd}px;
      }
   }
   .input-lg {
      font-size: ${(props) => props.theme.fs3};
      height: ${(props) => props.theme.heightLg}px;
      .custom_select__control,
      .custom_select__value-container,
      .custom_select__indicators {
         font-size: ${(props) => props.theme.fs3};
         height: ${(props) => props.theme.heightLg}px;
         min-height: ${(props) => props.theme.heightLg}px;
      }
   }
   .input-status-error {
      border: 1px solid ${(props) => props.theme.dangerColor} !important;
      &:focus {
         outline: 1px solid ${(props) => props.theme.dangerColor} !important;
      }
   }
`;

export const InputStyle = styled.div`
   width: ${(props) => props.width ?? `100%`};
   input,
   textarea {
      border-radius: ${(props) => (props.radiusfull ? `50px` : props.theme.halfBorderRadius)};
      border: 1px solid ${(props) => props.theme.borderColor};
      transition: all 0.1s ease;
      font-weight: ${(props) => props.theme.fontSemiBold};
      background-color: ${(props) => props.theme.boxBackground};
      height: 100%;
      width: 100%;
      max-width:100%;
      &[disabled] {
         background-color: ${(props) => props.theme.inputBackground};
         opacity: 0.7;
         cursor: not-allowed;
         &:hover{
            background-color: ${(props) => props.theme.inputBackground};
         }
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
      &:focus {
         background-color: ${(props) => props.theme.boxBackground};
         outline: 1px solid ${(props) => props.theme.mainColor};
      }
      &::placeholder {
         text-overflow: ellipsis;
         color: ${(props) => (props.theme.isDark ? `rgba(255,255,255,0.2)` : `rgba(0,0,0,0.2)`)};
      }
   }
   textarea {
      height: ${(props) => props.areaheight ?? `80px`} !important;
   }
`;
