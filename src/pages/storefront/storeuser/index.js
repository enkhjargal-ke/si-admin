import React, { useState } from 'react';
import { HeadTitle } from 'utils/elements/Styles';
import styled from 'styled-components';
import { Tabs } from 'components/custom';
import UserList from './UserList';
import UserConfig from './UserConfig';
import SocialConfig from './SocialConfig';

const index = (props) => {
   const [current, setCurrent] = useState('list');

   const SectionComponent = items?.find((item) => item.key === current)?.Component;

   return (
      <Container>
         <HeadTitle className="v2">
            <div className="text">{props.name}</div>
         </HeadTitle>
         <Tabs activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         <section className="section">
            <SectionComponent />
         </section>
      </Container>
   );
};

export default index;

const Container = styled.div`
   .section {
   }
   .v2 {
      padding: 20px 0px;
      .text {
         font-size: ${(props) => props.theme.fs5};
      }
   }
`;

const items = [
   {
      label: 'Хэрэглэгчийн жагсаалт',
      key: 'list',
      Component: UserList,
   },
   {
      label: 'Хэрэглэгчийн тохиргоо',
      key: 'config',
      Component: UserConfig,
   },
   {
      label: 'Холболтын тохиргоо',
      key: 'socialconfig',
      Component: SocialConfig,
   },
];
