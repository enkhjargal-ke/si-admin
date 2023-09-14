import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { useQuery } from '@tanstack/react-query'
import request from 'miscs/request'
import  { StyledCard, TopBorder } from "../components/Styles"

import { PieChart } from 'react-minimal-pie-chart';
import Tabs from "components/custom/Tabs"


const items = [
  {
    label: 'Хураангуй',
    key: 'summary',
    Component: (props) => <SummaryComp {...props} />
  },
  {
    label: 'Дэлгэрэнгүй',
    key: 'detail',
    Component: (props) => <DetailComp {...props} />
  },
]


const FormData = () => {
  const { typeid } = useParams();
  const [ currentTab, setCurrentTab ] = useState('summary');
  
  const {
    isLoading: loading,
    // formData = {},
 } = useQuery({
    queryKey: ['formdata', typeid],
    queryFn: () =>
       request({
          mainUrl: window.urls.elasticsearch,
          url: `/formdata/${typeid}`,
          // method: 'get',
          restype: 'elastic',
       }),
    // enabled: !isNew,
    onSuccess:(result) =>{
      console.log(result, "--------------->")
    },
 });

  return (
    <Container>
      <div className='card_sector'>
        <StyledCard className='card_parent'>
          <TopBorder />
          <div className='title'>3 хариулт ирсэн</div>
          <Tabs activeKey={currentTab} items={items} onChange={setCurrentTab} fill />
        </StyledCard>
        <div className='body_sector'>
            {items.find(item=>item.key ===currentTab)?.Component()}
        </div>
      </div>
    </Container>
  )
}

export default FormData

const Container = styled.div`
  padding-top:30px;
  .card_sector{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    transition: all 0.3s ease;
    .card_parent{
      padding-bottom:0px;
      .title{
        font-size: ${(props) => props.theme.xl};
        font-size: ${(props) => props.theme.fs6};
        color: ${(props) => props.theme.textColor};
        margin-bottom:24px;
      }
    }
    .body_sector{
      .select_body{
        .chart_parent{
          padding:25px;
          width:300px;
        }
      }
    }
  }
`

const data = [
  { title: 'One', value: 10, color: '#E38627' },
  { title: 'Two', value: 15, color: '#C13C37' },
  { title: 'Three', value: 20, color: '#6A2135' },
]

const Label = () =>{
  return(
    <div>Heeey</div>
  )
}

const SummaryComp = () => {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(undefined);
  const lineWidth = 600;

  const datas = data.map((entry, i) => {
    if (hovered === i) {
      return {
        ...entry,
        color: 'grey',
      };
    }
    return entry;
  });

  return(
    <StyledCard className='select_body'>
      <div className='title'>SummaryComp</div>
      <div className='title'>SummaryComp</div>
      <div className='chart_parent'>
        <PieChart
          data={datas}
          animate
          // style={{ height: '100%', width:'100%' }}
          // lengthAngle={-360}
          animationDuration={500}
          animationEasing="ease-out"
          // label={(data) => `${data.dataEntry.value} %`}
          label={({ x, y, dx, dy, dataEntry }) => (
            <text
              x={x}
              y={y}
              dx={dx}
              dy={dy}
              dominantBaseline="central"
              textAnchor="middle"
              style={{
                fontSize: '5px',
                fontFamily: 'sans-serif',
              }}
            >
              {/* {Math.round(dataEntry.percentage) + '%'} */}
              {/* {Math.round(dataEntry.value) + '%'} */}
              {dataEntry.value}
            </text>
          )}
          segmentsStyle={{ transition: 'stroke .3s', cursor: 'pointer' }}
          radius={50 - 7}
          segmentsShift={(index) => (index === selected ? 7 : 0.5)}
          labelStyle={{
            fontSize: "10px",
            fontColor: "FFFFFA",
            fontWeight: "600",
          }}
          // lineWidth={50} // border-width
          onClick={(event, index) =>{
            // console.log(e, "e------->")
            // console.log(segmentIndex, "segmentIndex------->")
            setSelected(index === selected ? undefined : index);
          }}

          onMouseOver={(_, index) => {
            setHovered(index);
          }}
          onMouseOut={() => {
            setHovered(undefined);
          }}

          // onKeyDown={(e, segmentIndex) =>{
          //   console.log(e, "e------->")
          //   console.log(segmentIndex, "segmentIndex------->")
          // }}
          center={[50, 50]}
        />;
      </div>
      
    </StyledCard>
  )
}

const DetailComp = () => {
  return(
    <div className=''>
        <StyledCard>
          <div className='title'>detail</div>
          <div className='title'>Detail</div>
        </StyledCard>
    </div>
  )
}

