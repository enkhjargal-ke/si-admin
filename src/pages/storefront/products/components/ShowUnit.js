import React, { useMemo, useState } from 'react';
import Switch from 'components/custom/Switch';
import SelectInput from 'components/custom/Select';
import styled, { keyframes } from 'styled-components';
import { Comma } from 'pages/general/plan/PlanDetail';
import TextInputCustom from 'components/custom/TextInput';
import { useForm } from 'react-hook-form';

const unitColumns = [
   { label: 'мгл', value: 'mg', group: 'Хүндийн жин', ratio: 0.000001 },
   { label: 'гр', value: 'g', group: 'Хүндийн жин', ratio: 0.001 },
   { label: 'кг', value: 'kg', group: 'Хүндийн жин', ratio: 1 },

   { label: 'мм', value: 'mm', group: 'Урт', ratio: 0.001 },
   { label: 'см', value: 'cm', group: 'Урт', ratio: 0.01 },
   { label: 'м', value: 'm', group: 'Урт', ratio: 1 },
];

const ShowUnit = ({ price }) => {
   const { setValue, watch } = useForm({
      mode: 'all',
      defaultValues: { totalunit: '', totaltype: 'mg', perunit: '', pertype: '' },
   });

   const units = watch();

   const [show, setShow] = useState(false);

   const onChange = (name, value) => {
      setValue(name, value);
   };

   const columns = useMemo(() => {
      const find = unitColumns.find((item) => item.value === units.totaltype);
      const filtered = unitColumns.filter((item) => item.group === find.group);
      onChange('pertype', filtered.at(1)?.value);
      return filtered;
   }, [units.totaltype]);

   const calculate = useMemo(() => {
      const perratio = unitColumns.find((item) => item.value === units.pertype)?.ratio;
      const totalratio = unitColumns.find((item) => item.value === units.totaltype)?.ratio;
      const ratio = totalratio / perratio;
      const perslice = price / units.totalunit;
      return (perslice * units.perunit) / ratio;
   }, [units]);

   return (
      <StyledUnit>
         <Switch checked={show} label="Ширхэгийн үнэ харуулах" onChange={setShow} />
         {show && (
            <div className="actions">
               <div className="unit_parents">
                  <div className="row">
                     <TextInputCustom
                        label="Нийт хэмжээ"
                        name="totalunit"
                        type="number"
                        autoFocus={true}
                        placeholder="0"
                        value={units.totalunit ?? ''}
                        onChange={(name, value) => onChange(name, value)}
                     />
                     <SelectInput
                        triggerClassName="triggerv2"
                        onValueChange={(value) => onChange('totaltype', value)}
                        isGroup
                        value={units.totaltype}
                        options={unitColumns}
                     />
                  </div>
                  <div className="row">
                     <TextInputCustom
                        label="Ширхэгийн хэмжээ"
                        name="perunit"
                        type="number"
                        placeholder="0"
                        value={units.perunit ?? ''}
                        onChange={(name, value) => onChange(name, value)}
                     />
                     <SelectInput
                        triggerClassName="triggerv2"
                        onValueChange={(value) => onChange('pertype', value)}
                        isGroup
                        // defaultValue={columns.at(0)?.value}
                        value={units.pertype}
                        options={columns}
                     />
                  </div>
               </div>
               <div className="unit_info">
                  <div className="label">Ширхэг бүрийн үнэ</div>
                  <div className="item">
                     ₮ {Comma(calculate)} / {units.perunit}
                     {columns.find((item) => item.value === units.pertype)?.value}
                  </div>
               </div>
            </div>
         )}
      </StyledUnit>
   );
};

export default ShowUnit;

const slideDownAndFade = keyframes`
   from {
      opacity: 0;
      transform: translateY(10px);
   }
   to {
      opacity: 1;
      transform: translateY(0);
   }
`;

const StyledUnit = styled.div`
   .actions {
      animation: ${slideDownAndFade} 0.3s ease;
      .unit_info {
         margin-top: 30px;
         .label {
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 12px;
         }
         .item {
            font-size: ${(props) => props.theme.fs4};
         }
      }
      .unit_parents {
         margin-top: 20px;
         display: flex;
         align-items: center;
         gap:30px;
         .row {
            width:50%;
            display:grid;
            grid-template-columns:65% 1fr;
            grid-template-rows:grid-end;
            gap:15px;
            .triggerv2 {
               margin-top:auto;
               width: 100%;
               border: 1px solid ${(props) => props.theme.borderColor};
            }
         }
      }
   }
`;
