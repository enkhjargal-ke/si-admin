import React, { useState } from 'react';
import Select from 'react-select';
import { styled } from 'styled-components';

const options = [
   { value: 'chocolate', label: 'Chocolate' },
   { value: 'strawberry', label: 'Strawberry' },
   { value: 'vanilla', label: 'Vanilla' },
];

export default function SelectInput() {
   const [selectedOption, setSelectedOption] = useState(null);

   return (
      <div className="App">
         <StyledSelect
            placeholder="Сонгох..."
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            menuPortalTarget={document.body}
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
            options={options}
            isClearable
            classNamePrefix="custom_select"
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
         />
      </div>
   );
}
// min-height: 38px; oor deeree iim bsan
const StyledSelect = styled(Select)`
   .custom_select__control {
      background-color: ${(props) => props.theme.boxBackground};
      border-color: ${(props) => props.theme.borderColor};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      min-height: 36px; 
      &:hover {
         border-color: ${(props) => props.theme.borderColor};
         background-color: ${(props) => props.theme.lightMainColor};
      }
      .custom_select__input-container {
         color: ${(props) => props.theme.textColor};
         .custom_select__input{
          &::placeholder{
            color:red;
          }
         }
      }
      .custom_select__single-value {
         color: ${(props) => props.theme.textColor};
      }
   }

   .custom_select__indicators {
      .custom_select__indicator-separator {
         background-color: ${(props) => props.theme.borderColor};
      }
      .custom_select__indicator {
         svg {
            width: 16px;
            height: 16px;
            fill: ${(props) => props.theme.mainColor};
         }
      }
   }
   .custom_select__control--is-focused {
      border-color: ${(props) => props.theme.mainColor};
   }
`;
