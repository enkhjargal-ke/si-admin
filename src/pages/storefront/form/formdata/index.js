import React, { useState } from 'react';
import styled from 'styled-components';
import { StyledCard, TopBorder } from '../components/Styles';
import List from 'pages/storefront/form/formdata/ListFormdata';
// import Summary from './Summary'
import Detail from './Detail';
// import { PieChart } from 'react-minimal-pie-chart';
import { converts } from 'utils/hooks/queriesWithTranlate';
import { Skeleton, Tabs } from 'components/custom';
import { useParams } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';

const FormData = () => {
   const { typeid } = useParams();
   // const total = queryData('formdata_count', typeid)
   const [formData, setFormData] = useState(undefined);
   const [selected, setSelected] = useState({});
   const [currentTab, setCurrentTab] = useState('list');

   const query = useQuery({
      queryKey: ['formdata_count', typeid],
      queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/formdata/count/${typeid}` }),
   });

   const { isError, isLoading } = useQuery({
      queryKey: [qKey.ft, typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form?id=${typeid}`,
            method: 'get',
         }),
      onSuccess: (resdata) => {
         setFormData({ ...resdata, _source: converts[qKey.ft](resdata?._source) });
      },
   });

   const setSelect = (props) => {
      setSelected(props);
      setCurrentTab('detail');
   };

   if (isError) return <div>Серверийн алдаа!!!</div>;
   // 2 tab tai rout iig ijil comp solidog bolgo

   return (
      <Container>
         {isLoading ? (
            <Skeleton height="500px" />
         ) : (
            <div className="card_sector">
               <StyledCard className="card_parent">
                  <TopBorder className="top_border" />
                  <div className="title">
                     <div className="text">{formData?._source?.title}</div>
                     <div className="count">
                        Оруулсан мэдээлэл / <div className="bold"> {query.data}</div>
                     </div>
                  </div>
                  <Tabs className="custom_tabs" activeKey={currentTab} items={items} onChange={setCurrentTab} fill />
               </StyledCard>
               <div className="body_sector">
                  {items.find((item) => item.key === currentTab)?.Component({ setSelect, selected, formData, isSuccess: formData?._id })}
               </div>
            </div>
         )}
      </Container>
   );
};

export default FormData;

export const width = 700;

const Container = styled.div`
   padding-top: 30px;
   display: flex;
   flex-direction: column;
   align-items: center;
   .card_sector {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      max-width: ${width}px;
      gap: 15px;
      transition: all 0.3s ease;
      .card_parent {
         width: 100%;
         padding-bottom: 0px;
         padding-top: 15px;
         .custom_tabs {
            .tab_item {
               line-height: 54px;
            }
         }
         .top_border {
            height: 2px;
         }
         .title {
            color: ${(props) => props.theme.textColor};
            margin-bottom: 4px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-weight: ${(props) => props.theme.fontSemiBold};
            .text {
               font-size: ${(props) => props.theme.fs6};
            }
            .count {
               display: flex;
               gap: 4px;
               color: ${(props) => props.theme.lightTextColor};
               font-size: ${(props) => props.theme.fs2};
               .bold {
                  font-size: ${(props) => props.theme.fs4};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  color: ${(props) => props.theme.textColor};
               }
            }
         }
      }
      .body_sector {
         .select_body {
            .chart_parent {
               padding: 25px;
               width: 300px;
            }
         }
      }
   }
`;

const items = [
   // {
   //   label: 'Хураангуй',
   //   key: 'summary',
   //   Component: (props) => <Summary {...props} />
   // },
   {
      label: 'Жагсаалт',
      key: 'list',
      Component: (props) => <List {...props} />,
   },
   {
      label: 'Дэлгэрэнгүй',
      key: 'detail',
      disabled: true,
      Component: (props) => <Detail {...props} />,
   },
];

// const data = [
//   { title: 'One', value: 10, color: '#E38627' },
//   { title: 'Two', value: 15, color: '#C13C37' },
//   { title: 'Three', value: 20, color: '#6A2135' },
// ]

// const SummaryComp = () => {
//   const [selected, setSelected] = useState(null);
//   const [hovered, setHovered] = useState(undefined);
//   const lineWidth = 600;

//   const datas = data.map((entry, i) => {
//     if (hovered === i) {
//       return {
//         ...entry,
//         color: 'grey',
//       };
//     }
//     return entry;
//   });

//   return(
//     <StyledCard className='select_body'>
//       <div className='title'>SummaryComp</div>
//       <div className='title'>SummaryComp</div>
//       <div className='chart_parent'>
//         <PieChart
//           data={datas}
//           animate
//           // style={{ height: '100%', width:'100%' }}
//           // lengthAngle={-360}
//           animationDuration={500}
//           animationEasing="ease-out"
//           // label={(data) => `${data.dataEntry.value} %`}
//           label={({ x, y, dx, dy, dataEntry }) => (
//             <text
//               x={x}
//               y={y}
//               dx={dx}
//               dy={dy}
//               dominantBaseline="central"
//               textAnchor="middle"
//               style={{
//                 fontSize: '5px',
//                 fontFamily: 'sans-serif',
//               }}
//             >
//               {/* {Math.round(dataEntry.percentage) + '%'} */}
//               {/* {Math.round(dataEntry.value) + '%'} */}
//               {dataEntry.value}
//             </text>
//           )}
//           segmentsStyle={{ transition: 'stroke .3s', cursor: 'pointer' }}
//           radius={50 - 7}
//           segmentsShift={(index) => (index === selected ? 7 : 0.5)}
//           labelStyle={{
//             fontSize: "10px",
//             fontColor: "FFFFFA",
//             fontWeight: "600",
//           }}
//           // lineWidth={50} // border-width
//           onClick={(event, index) =>{
//             // console.log(e, "e------->")
//             // console.log(segmentIndex, "segmentIndex------->")
//             setSelected(index === selected ? undefined : index);
//           }}

//           onMouseOver={(_, index) => {
//             setHovered(index);
//           }}
//           onMouseOut={() => {
//             setHovered(undefined);
//           }}

//           // onKeyDown={(e, segmentIndex) =>{
//           //   console.log(e, "e------->")
//           //   console.log(segmentIndex, "segmentIndex------->")
//           // }}
//           center={[50, 50]}
//         />;
//       </div>

//     </StyledCard>
//   )
// }
