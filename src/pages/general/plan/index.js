import React from 'react';
import { HeadTitle } from 'miscs/elements/Styles';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import useSearchParams from 'miscs/CustomSearchParams';
import PlanDetail from './PlanDetail';
import { BiWorld } from 'react-icons/bi';
import { Steps, Tag } from 'antd';
import LandingPage from '../landing';
import { MdWorkspacePremium } from 'react-icons/md';
import PlanCards from '../components/PlanCards';

const Plan = () => {
   const [search, setSearch] = useSearchParams({});
   const { data: webData = {} } = useQuery({
      queryKey: ['web', search.webid],
      queryFn: () => request({ url: `web/${search.webid}` }),
      enabled: !!search.webid,
   });

   const { data = [], isLoading } = useQuery({ queryKey: ['plan'], queryFn: () => request({ mainUrl: window.urls.web, url: 'plan' }) });
   const selectedPlan = data.find((item) => item.id === search.plan);

   const RouteAction = ({ webid }) => {
      setSearch({ webid: webid, plan: search.plan });
   };

   const checkStep = () => {
      if (search.webid && search.plan) return 2;
      if (search.plan) return 1;
      if (search.webid) return 1;
      return 0;
   };

   const items = [
      {
         title: 'Багц сонгох',
         status: search.plan ? 'finish' : search.webid ? 'process' : 'process',
         description: (
            selectedPlan?.name && <StyledTag>
               <Tag icon={<MdWorkspacePremium />} color="geekblue">
                  {selectedPlan?.name}
               </Tag>
            </StyledTag>
         ),
      },
      {
         title: 'Сайт сонгох',
         description: (
            webData?.name && <StyledTag>
               <Tag icon={<BiWorld />} color="geekblue">
                  {webData?.name}
               </Tag>
            </StyledTag>
         ),
         status: search.webid ? 'finish' : '',
      },
      { title: 'Хугацаа сонгох' },
   ];

   const stepOnchange = (event) => {
      if (event === 1) {
         if (search.type !== 'redirect') {
            if (!selectedPlan?.id) {
               return;
            }
            setSearch({ plan: selectedPlan.id });
         }
      } else if (event === 0) setSearch(search.type === 'redirect' ? { type: search.type, webid: search.webid } : {});
   };

   return (
      <Container>
         <HeadTitle>
            <div className="text">Багц сонгох</div>
         </HeadTitle>
         <div className="section_parent">
            <div className="middle_body">
               <div className="step_header">
                  <Steps onChange={stepOnchange} current={checkStep()} items={items} />
               </div>
               {/* <div className="active_header">
                  <div
                     onClick={() => setSearch(search.type === 'redirect' ? { type: search.type, webid: search.webid } : {})}
                     className="item_text"
                  >
                     {selectedPlan?.name}
                  </div>
                  {selectedPlan?.name && webData?.name ? <span className="slash">/</span> : null}
                  <div onClick={() => (search.type === 'redirect' ? null : setSearch({ plan: selectedPlan.id }))} className="item_text">
                     {webData?.name}
                  </div>
               </div> */}
               {!search.plan ? (
                  <PlanCards data={data ?? []} setSearch={setSearch} search={search} loading={isLoading} />
               ) : !search.webid ? (
                  <div className="container_list">
                     <LandingPage onlyList setSearch={RouteAction} />
                  </div>
               ) : (
                  <PlanDetail setSearch={setSearch} data={selectedPlan} />
               )}
            </div>
         </div>
      </Container>
   );
};

export default Plan;

const StyledTag = styled.div`
   display: flex;
   align-items: center;
   gap: 8px;
   .ant-tag {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-inline-end: 0px;
      line-height: 23px;
      font-weight:  ${props=>props.theme.fontSemiBold};
      text-transform: lowercase;
      svg{
         font-size:15px;
      }
      span {
         ::first-letter {
            text-transform: uppercase;
         }
      }
   }
`;

const Container = styled.div`
   .section_parent {
      display: flex;
      justify-content: center;
      width: 100%;
      .middle_body {
         // max-width: 60dvw;
         // width:60dvw;
         width: 92%;
         margin-bottom: 100px;
         .step_header {
            margin-bottom: 50px;
            .ant-steps-item-finish {
               .ant-steps-item-icon {
                  background-color: ${(props) => props.theme.boxBackground};
               }
            }
         }
         // .active_header {
         //    display: flex;
         //    padding: 20px 0px;
         //    gap: 15px;
         //    font-weight:  ${props=>props.theme.fontBold};
         //    font-size: ${(props) => props.theme.fs2};
         //    .item_text {
         //       cursor: pointer;
         //       &:hover {
         //          opacity: 0.8;
         //          background-color: ${(props) => props.theme.inputBackground};
         //       }
         //    }
         // }
         .container_list {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-gap: 50px;
         }
      }
   }
`;
