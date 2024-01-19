import React from 'react';
import { Checkbox } from 'components/custom';
import styled from 'styled-components';
import Accordning from 'components/custom/Accordning';

const GroupRoles = ({ data = [], setValue, selected = [] }) => {
   let group = Object.groupBy(data, ({ group }) => group);

   return (
      <Container>
         <Accordning
            defaultValue={0}
            opions={Object.keys(group)?.map((element) => ({
               title: element,
               content: (
                  <div className="handle_container">
                     {group?.[element].map((item, ind) => {
                        return (
                           <div key={ind} className="items">
                              <Checkbox
                                 label={item.nameMon}
                                 checked={selected?.includes(item.id)}
                                 onChange={() => {
                                    setValue(
                                       'permission_ids',
                                       selected?.includes(item.id) ? [...selected.filter((s) => s !== item.id)] : [...selected, item.id]
                                    );
                                 }}
                              />
                           </div>
                        );
                     })}
                  </div>
               ),
            }))}
            withBorder
         />
      </Container>
   );
};

export default GroupRoles;

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   width: 100%;
   padding: 15px 0px;
   .handle_container {
      color: ${(props) => props.theme.textColor};
      // padding-top: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
   }
`;
