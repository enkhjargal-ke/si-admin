import React from 'react';
import { Select } from 'antd';
export const Option = Select.Option;

const SelectComponent = React.forwardRef(function Search(props, ref) {
   return (
      <Select
         className={props.defaultstyle ? `` : 'styled_select'}
         ref={ref}
         {...props}
         style={{ zIndex:5 }}
         dropdownStyle={{ zIndex: 2000000 }}
      >
         {props.children}
      </Select>
   );
});

export default SelectComponent;
