import React, { useState } from 'react';
// import { HeadTitle } from 'utils/elements/Styles';
import styled from 'styled-components';
import { Tabs } from 'components/custom';
import Header from 'components/layouts/Header';
import UserConfig from './UserConfig';
import SocialConfig from './SocialConfig';

const SettingPage = (props) => {
   const [current, setCurrent] = useState('config');
   const SectionComponent = items?.find((item) => item.key === current)?.Component;

   return (
      <Container>
         <Header headerAsset={props?.headerAsset} title={props.name} style="padding:20px 0px" />
         <Tabs activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         <section className="section">
            <SectionComponent />
         </section>
      </Container>
   );
};

export default SettingPage;

const Container = styled.div`
   .v2 {
      padding: 20px 0px;
      .text {
         font-size: ${(props) => props.theme.fs5};
      }
   }
`;

const items = [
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
