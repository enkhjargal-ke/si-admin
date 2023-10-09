import React from 'react';
import { HeadTitle } from 'miscs/elements/Styles';
import styled from 'styled-components';
// import PlanComponent from '../components/PlanComponent';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import useSearchParams from 'miscs/CustomSearchParams';
import PlanDetail from './PlanDetail';
import LandingPage from '../landing';
// import { getWeb } from '../components/useQueryFn';
import PlanCards from '../components/PlanCards';

const Plan = () => {
   const [ search, setSearch ] = useSearchParams({});
   // const { data: webData = {} } = getWeb({ storeid:search.webid  })
   const { data: webData = {} } = useQuery({ queryKey: ['web', search.webid], queryFn: () => request({ url: `web/${search.webid}` }), enabled: !!search.webid })
   const { data = [], isLoading } = useQuery({ queryKey: ['plan'], queryFn: () => request({ mainUrl: window.urls.web, url: 'plan' }) });
   const selectedPlan = data.find(item=>item.id === search.plan)

   const RouteAction = ({ webid }) => {
      setSearch({ webid:webid, plan:search.plan })
   }

   // duussan web ees userj orj ireh bolomjtoigoor ingej hiisen

   // console.log(webData, "--------->")
   return (
      <Container>
         <HeadTitle><div className="text">Багц сонгох</div></HeadTitle>
         <div className='section_parent'>
            <div className='middle_body'>
               <div className='active_header'>
                  <div onClick={()=>setSearch(search.type === "redirect"?{type:search.type, webid:search.webid}:{})} className='item_text'>{selectedPlan?.name}</div>
                  {(selectedPlan?.name && webData?.name) ? <span className='slash'>/</span> : null}
                  <div onClick={()=> search.type === "redirect" ? null : setSearch({ plan: selectedPlan.id  }) } className='item_text'>{webData?.name}</div>
               </div>

               {!search.plan ? (
                  <PlanCards data={data??[]} setSearch={setSearch} search={search} loading={isLoading} />
                  // <div className="plans">
                  //    {data.map((item, i) => (
                  //       <PlanComponent setSearch={setSearch} search={search} key={i} data={item} />
                  //    ))}
                  // </div>
               ) : (
                  !search.webid
                  ? <div className='container_list'><LandingPage onlyList setSearch={RouteAction} /></div>
                  : <PlanDetail setSearch={setSearch} data={selectedPlan} />
               )}
            </div>
         </div>
      </Container>
   );
};

export default Plan;

const Container = styled.div`
   .section_parent{
      display: flex;
      justify-content:center;
      width:100%;
      .middle_body{
         // max-width: 60dvw;
         // width:60dvw;
         width:92%;
         margin-bottom:100px;
         .active_header{
            display:flex;
            padding: 20px 0px;
            gap:15px;
            font-weight:600;
            font-size:${props=>props.theme.fs2};
            .item_text{
               cursor:pointer;
               &:hover{
                  opacity:0.8;
                  background-color:${props=>props.theme.inputBackground};
               }
            }
         }
         // .plans {
         //    width: 100%;
         //    gap: 40px;
         //    display: flex;
         //    margin-bottom: 30px;
         //    justify-content:center;
         // }
         .container_list{
            display: flex;
            flex-wrap: wrap;
            justify-content:center;
            gap: 30px;
            // display:grid;
            // grid-template-columns: repeat(3, 1fr);
            // grid-gap:30px;
         }
      }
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
