// import { InputStyle } from 'utils/elements/Styles';
import { Switch } from 'components/custom';
import React from 'react';

const SwitchInput = React.forwardRef(function Search(props, ref) {
   return (
      <Switch
         {...props.register}
         {...props}
         checked={props.checked}
         onChange={(checked) => props.onChange(props.register.name, checked)}
         ref={ref}
      />
   );
});

export default SwitchInput;
