import React, { forwardRef } from 'react';
import Select from 'react-select';
// import CreatableSelect from 'react-select/creatable';
import styled from 'styled-components';
import { TextInputStyle } from './TextInput';
import { Label, ErrorMessage } from 'components/custom';
import { Controller } from 'react-hook-form';
import { EmptySm } from 'components/EmptyState';

const SelectInput = forwardRef(({ width, tooltip, label, ...props }, ref) => {
   const s_value = props.selectValue ?? `value`;
   const s_label = props.selectLabel ?? `label`;

   const selectprops = {
      styles: { menuPortal: (base) => ({ ...base, zIndex: 9999 }) },
      placeholder: props.placeholder ?? 'Сонгох...',
      menuPortalTarget: document.body,
      options: props.options ?? [],
      isSearchable: true,
      isMulti: props.isMulti ?? false,
      isDisabled: props.isDisabled ?? false,
      closeMenuOnSelect: !props.isMulti,
      isLoading: props.isLoading ?? false,
      isClearable: props.isClearable ?? true,
      classNamePrefix: 'custom_select',
      className: `input-${props.sizes ?? 'md'} input-status-${props.error ? `error` : ``}`,
      noOptionsMessage: () => <EmptySm />,
      getOptionLabel: (option) => option[s_label],
      getOptionValue: (option) => option[s_value],
      width: width,
      // menuIsOpen:true,
      onInputChange: props.onInputChange ?? undefined,
      components: props.components,
      
      // zowhon onCreateOption baigaa ued
      // onCreateOption: props.onCreateOption,
      // getNewOptionData: (_, optionLabel) => ({ key: optionLabel }), // zowhon onCreateOption baigaa ued
      // formatCreateLabel: (inputVal) => `${inputVal} - Нэмэх`, // zowhon onCreateOption baigaa ued
   };

   function Action(value, danger) {
      return {
         value: props.isMulti
            ? props.options?.filter((c) => value?.includes(c[s_value]))
            : props.options?.find((c) => c[s_value] === value),
         danger: danger ? true : false,
      };
   }

   return (
      <TextInputStyle className={props.className} justinp={props.onlyInp ? props.onlyInp?.toString() : ``}>
         <Label {...{ label, tooltip }} required={props?.rules?.required} />
         {props?.control ? (
            <Controller
               control={props?.control}
               name={props.name}
               rules={props.rules}
               render={({ field, fieldState }) => {
                  return (
                     <>
                        <StyledSelect
                           {...selectprops}
                           {...field}
                           {...Action(field.value, fieldState?.error)}
                           onChange={(val) =>
                              props.isMulti
                                 ? (field.onChange?.(val.map((c) => c[s_value])), props.onChange?.(val))
                                 : field.onChange?.(val?.[s_value], props.onChange?.(val)) ?? null
                           }
                           ref={field.ref}
                        />
                        <ErrorMessage error={fieldState?.error} />
                     </>
                  );
               }}
            />
         ) : (
            <>
               <StyledSelect
                  {...selectprops}
                  {...props}
                  onChange={(val) =>
                     props.isMulti ? props.onChange?.(val.map((c) => c[s_value])) : props.onChange?.(val?.[s_value] ?? null)
                  }
                  {...Action(props.value, props?.error)}
                  ref={ref}
               />
               <ErrorMessage error={props?.error} />
            </>
         )}
      </TextInputStyle>
   );
});

SelectInput.displayName = 'SelectInput';
export default SelectInput;

const WithForward = forwardRef((props, ref) => (
   // props.onCreateOption ? <CreatableSelect {...props} ref={ref} /> :
   <Select {...props} ref={ref} />
));
WithForward.displayName = 'WithForward';

const StyledSelect = styled(WithForward)`
   width: 100%;
   max-width: 100%;
   .custom_select__control {
      background-color: ${(props) => props.theme.boxBackground};
      border-color: ${(props) => (props.danger ? props.theme.dangerColor : props.theme.borderColor)};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      // min-height: 36px;
      height: max-content !important;
      width: ${(props) => props.width ?? `100%`};
      &:hover {
         border-color: ${(props) => (props.danger ? props.theme.dangerColor : props.theme.borderColor)};
         background-color: ${(props) => (props.isMulti ? `inheret` : props.theme.lightMainColor)};
      }
      .custom_select__value-container--is-multi {
         height: max-content;
      }
      .custom_select__input-container {
         color: ${(props) => props.theme.textColor};
      }
      .custom_select__single-value {
         color: ${(props) => props.theme.textColor};
      }
      .custom_select__multi-value {
         background-color: ${(props) => props.theme.lightMainColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         .custom_select__multi-value__label {
            color: ${(props) => props.theme.textColor};
         }
         .custom_select__multi-value__remove {
            svg {
               fill: ${(props) => props.theme.lightTextColor};
            }
            &:hover {
               background-color: ${(props) => props.theme.bgHover};
               svg {
                  fill: ${(props) => props.theme.mainColor};
               }
            }
         }
      }
   }
   .custom_select__control--is-focused {
      border-color: ${(props) => (props.danger ? props.theme.dangerColor : props.theme.mainColor)};
      box-shadow: 0 0 0 0.5px ${(props) => (props.danger ? props.theme.dangerColor : props.theme.mainColor)};
   }
   .custom_select__control--is-disabled {
      opacity: 0.8;
      .custom_select__single-value--is-disabled {
         color: ${(props) => props.theme.lightTextColor};
      }
      .custom_select__indicators {
         .custom_select__indicator {
            svg {
               fill: ${(props) => props.theme.lightTextColor};
            }
         }
      }
   }

   .custom_select__indicators {
      .custom_select__indicator-separator {
         // background-color: ${(props) => props.theme.borderColor};
         display: none;
      }
      .custom_select__indicator {
         svg {
            width: 16px;
            height: 16px;
            fill: ${(props) => props.theme.mainColor};
         }
      }
   }
`;

// theme={(theme) => ({
//   ...theme,
//   borderRadius: 0,
//   colors: {
//     ...theme.colors,
//     primary25: 'hotpink',
//     primary: 'black',
//   },
// })}
// classNames={{
//    control: (state) => (state.isFocused ? 'border-red-600' : 'border-grey-300'),
// }}
