import React from 'react';
import { HeadTitle } from 'miscs/elements/Styles';
import styled from 'styled-components';
import PlanComponent from '../components/PlanComponent';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import useSearchParams from 'miscs/CustomSearchParams';
import PlanDetail from './PlanDetail';

const Plan = () => {
   const [search, setSearch] = useSearchParams({});
   const { data = [] } = useQuery({ queryKey: ['plan'], queryFn: () => request({ mainUrl: window.urls.plan, url: 'plan' }) });

   return (
      <Container>
         <HeadTitle>
            <div className="text">Plan</div>
         </HeadTitle>

         {!search.detail ? (
            <div className="plans">
               {data.map((plan, i) => (
                  <PlanComponent setSearch={setSearch} key={i} data={plan} />
               ))}
            </div>
         ) : (
            <PlanDetail setSearch={setSearch} data={data.find(item=>item.id === search.detail)} />
         )}
      </Container>
   );
};

export default Plan;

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
