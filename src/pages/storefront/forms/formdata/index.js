import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import  { StyledCard, TopBorder } from "../components/Styles"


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
  const [ currentTab, setCurrentTab ] = useState('summary');
  const [ activeBorder, setActiveBorder ] = useState({ width:0, offsetLeft:0 })

  return (
    <Container>
      <div className='card_sector'>
        {/* <Skeleton /> */}
        <StyledCard className='card_parent'>
          <TopBorder />
          <div className='title'>3 хариулт ирсэн</div>
          {/* <div className='title'>hehehehe</div> */}
          <div className='tabs'>
            {items.map((item,index)=>{
              return(
                <Tabitems currentTab={currentTab} items={item} key={index} onChange={setCurrentTab} 
                  setActiveBorder={setActiveBorder}
                />
              )
            })}
            <ActiveBorder {...activeBorder} className='active_line'/>
          </div>
        </StyledCard>
        <div className='body_sector'>
            {items.find(item=>item.key ===currentTab)?.Component()}
        </div>
      </div>
    </Container>
  )
}

export default FormData

const Tabitems = ({ items, currentTab, onChange, setActiveBorder }) =>{
  const elementRef = useRef()

  useEffect(() => {
    if(currentTab === items.key){
      const current = elementRef.current
      setActiveBorder({ width: current.offsetWidth, offsetLeft: current.offsetLeft })
    }
  }, [currentTab]);

  return(
    <div onClick={()=>onChange(items.key)} className={`tab_item ${currentTab === items.key ? `active_tab` : ``}`}>
      <div ref={elementRef}  className='text_item'>{items.label}</div>
    </div>
  )
}

const SummaryComp = () => {
  return(
    <div className=''>
      <StyledCard>
        <div className='title'>SummaryComp</div>
        <div className='title'>SummaryComp</div>
      </StyledCard>
  </div>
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

const ActiveBorder = styled.div`
  position:absolute;
  bottom:0;
  height:3px;
  background-color:${props=>props.theme.mainColor};
  width:${props=>props.width}px;
  left:${props=>props.offsetLeft}px;
  transition:all 0.2s ease;
  border-radius: 3px 3px 0px 0px;
`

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
      .tabs{
        position:relative;
        display:flex;
        justify-content:space-evenly;
        // gap:30px;
        .tab_item{
          cursor:pointer;
          line-height:46px;
          font-weight:500;
          font-size:${(props) => props.theme.fs2};
          color: ${(props) => props.theme.textColor};
          user-select:none;
          width:50%;
          display:flex;
          justify-content:center;
          border-radius: 6px 6px 0px 0px;
          &:hover{
            background-color:${props=>props.theme.inputBackground};
          }
        }
        .active_tab{
          color: ${(props) => props.theme.mainColor};
        }
      }
      .title{
        font-size: ${(props) => props.theme.xl};
        font-size: ${(props) => props.theme.fs6};
        color: ${(props) => props.theme.textColor};
        margin-bottom:24px;
      }
    }
  }
`