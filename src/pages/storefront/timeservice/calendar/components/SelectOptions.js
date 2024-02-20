import { Checkbox } from 'components/custom';
import React from 'react';
import { useController } from 'react-hook-form';
import { styled } from 'styled-components';

const SelectOptions = ({ control, name, setValue, data = [] }) => {
   const { field } = useController({ control: control, name: name, defaultValue: [] });
   const levels = Object.groupBy(data, ({ level }) => level);
   console.log(levels, field.value);
   return (
      <StyledOptions>
         {Object.keys(levels).map((item, index) =>
            index === 0 ? (
               <div className="box" key={index}>
                  {levels[item].map((it, ind) => (
                     <div key={ind} className="item">
                        <Checkbox
                           onChange={() => {
                              field.onChange([...field.value.toSpliced(index, field.value.length, it.key)]);
                           }}
                           checked={field.value[index] === it.key}
                           label={it.name}
                        />
                     </div>
                  ))}
               </div>
            ) : (
               data.filter((it) => it.parent_key === field.value[index - 1]).length !== 0 && (
                  <div key={index} className="box">
                     {levels[item].map(
                        (it, ind) =>
                           it.parent_key === field.value[index - 1] && (
                              <div key={ind} className="item">
                                 <Checkbox
                                    onChange={() => {
                                       field.onChange([...field.value.toSpliced(index, field.value.length, it.key)]);
                                    }}
                                    checked={field.value[index] === it.key}
                                    label={it.name}
                                 />
                              </div>
                           )
                     )}
                  </div>
               )
            )
         )}
      </StyledOptions>
   );
};
export default SelectOptions;
const StyledOptions = styled.div`
   .box {
      padding: 20px 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
   }
`;
const myCallback = ({ level, key }) => {
   return level === 1 ? 'level1' : 'level';
};
