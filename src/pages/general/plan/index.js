import React from 'react';
import { HeadTitle } from 'miscs/elements/Styles';
import styled from 'styled-components';
import PlanComponent from '../components/PlanComponent';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import useSearchParams from 'miscs/CustomSearchParams';
import PlanDetail from './PlanDetail';
import LandingPage from '../landing';

const Plan = () => {
   const [ search, setSearch ] = useSearchParams({});
   const { data: webData = {} } = useQuery({ queryKey: ['web', search.webid], queryFn: () => request({ url: `web/${search.webid}` }), enabled: !!search.webid })
   const { data = [] } = useQuery({ queryKey: ['plan'], queryFn: () => request({ mainUrl: window.urls.plan, url: 'plan' }) });

   const RouteAction = ({ webid }) => {
      setSearch({ webid:webid, detail:search.detail })
   }

   const selectedPlan = data.find(item=>item.id === search.detail)
   // duussan web ees userj orj ireh bolomjtoigoor ingej hiisen

   return (
      <Container>
         <HeadTitle><div className="text">Plan</div></HeadTitle>
         <div className='active_header'>
            <div className='webinfo'>{webData?.name}, {selectedPlan?.name}</div>
         </div>
         {!search.detail ? (
            <div className="plans">
               {data.map((plan, i) => (
                  <PlanComponent setSearch={setSearch} search={search} key={i} data={plan} />
               ))}
            </div>
         ) : (
            !search.webid
            ? <WebList><div className='container_list'><LandingPage onlyList setSearch={RouteAction} /></div></WebList> 
            : <PlanDetail setSearch={setSearch} data={selectedPlan} />
         )}
      </Container>
   );
};

export default Plan;

const WebList = styled.div`
   display: flex;
   justify-content:center;
   width:100%;
   padding-bottom:50px;
   .container_list{
      display: flex;
      flex-wrap: wrap;
      gap: 30px;
      max-width: 60dvw;
   }
`

const Container = styled.div`
   .plans {
      width: 100%;
      gap: 30px;
      display: flex;
      justify-content: center;
      margin-bottom: 30px;
      flex-wrap: wrap;
   }
`;

// const plandata = [
//   {
//     planName: "Basic",
//     name: 'Энгийн',
//     price: "500.000₮",
//     deadline: '1 сарын эрх',
//     features: [
//       "Web builder",
//       "SEO"
//     ]
//   },
//   {
//     planName: "Standart",
//     name: 'Стандарт',
//     price: "700.000₮",
//     deadline: '1 сарын эрх',
//     features: [
//       "Web builder",
//       "SEO",
//       "Онлайн захиалга",
//       "Хэрэглэгчийн удирдлага",
//       "Төлбөрийн шийдлүүд",
//       "Сургалт, тусламж, засвар үйлчилгээ"
//     ]
//   },
//   {
//     planName: "Premium",
//     name: 'Премиум',
//     price: "1.000.000₮",
//     deadline: '1 сарын эрх',
//     features: [
//       "Web builder",
//       "SEO",
//       "Онлайн захиалга",
//       "Хэрэглэгчийн удирдлага",
//       "Төлбөрийн шийдлүүд",
//       "Сургалт, тусламж, засвар үйлчилгээ",
//       "Хямдрал & купон",
//       "Бэлгийн карт",
//       "Тайлан анализ"
//     ]
//   }
// ]
