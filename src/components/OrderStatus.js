import React, { useState, useEffect, useMemo } from 'react'
import styled, { keyframes } from 'styled-components'
import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from 'react-icons/hi2'
import { TooltipWithTrigger, Button } from './custom'
import { useOrderNotify } from 'utils/hooks/useZustand'

// const notifType = {
//    new: 'new',
//    update: 'update',
// }

const OrderStatus = ({ menuOpen }) => {
   const audioRef = React.useRef(null)
   const { setOrder, orderSoundOn, oneTimeSignal, isConnected, activeUserCount } = useOrderNotify()
   // const [ audio ] = useState(new Audio(`/voice/new.mp3`))
   const [playing, setPlaying] = useState(false)

   useEffect(() => {
      playing ? audioRef?.current?.play() : audioRef?.current?.pause()
      // if (!playing) {
      //    setOrder({ oneTimeSignal: false })
      // }
   }, [playing])

  

   useEffect(() => {
      audioRef?.current?.addEventListener('ended', () => setPlaying(false))
      return () => {
         audioRef?.current?.removeEventListener('ended', () => setPlaying(false))
      }
   }, [])

   useMemo(() => {
      if (!orderSoundOn) {
         setPlaying(false)
      }
   }, [orderSoundOn])

   useEffect(() => {
      if (oneTimeSignal && orderSoundOn) {
         setPlaying(true)

         setTimeout(()=>{
            setOrder({ oneTimeSignal: false })
         },5000)
      }
   }, [oneTimeSignal])

   return (
      <StyledStatus menuOpen={menuOpen ?? ''}>
         <audio ref={audioRef} src={`/voice/new.mp3`} />
         <div className="left">
            <div className={`dot_parent ${isConnected?`connected`:`disconnected`}`}>
               <div className="dots" />
            </div>
            {menuOpen && <div className="time">{activeUserCount}</div>}
         </div>
         <TooltipWithTrigger
            content={
               <StatusContent>
                  <div className="title">Дуу {orderSoundOn ? `нээлттэй` : `хаалттай`} </div>
                  <div className="description">Шинэ захиалга орж ирэх болон захиалгын төлөв өөрчлөгдөхөд дуу сонсогдохгүй</div>
                  {orderSoundOn && (
                     <div className="test_button">
                        <Button disabled={playing} onClick={() => (audioRef.current?.play(), setPlaying(true))} variant="secondary" sizes="sm">
                           {playing ? `.........` : `Дуу шалгах`}
                        </Button>
                     </div>
                  )}
               </StatusContent>
            }
         >
            <div onClick={() => setOrder({ orderSoundOn: !orderSoundOn })} className="sound_icon">
               {orderSoundOn ? <HiOutlineSpeakerWave /> : <HiOutlineSpeakerXMark />}
               {playing && <HiOutlineSpeakerWave className="pulseSvg" />}
            </div>
         </TooltipWithTrigger>
      </StyledStatus>
   )
}

export default OrderStatus

const StatusContent = styled.div`
   display: flex;
   flex-direction: column;
   gap: 10px;
   .title {
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .description {
      font-size: 11px;
   }
   .test_button {
      padding: 10px 0px;
      display: flex;
      justify-content: flex-end;
      color: ${(props) => props.theme.mainColor};
   }
`

const pulse = keyframes`
    75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
`

const pulseSound = keyframes`
   75%, 100% {
    transform: scale(2.5);
    opacity: 0;
  }
`

const StyledStatus = styled.div`
   /* margin-bottom: 8px; */
   display: flex;
   align-items: center;
   justify-content: space-between;
   width: 100%;
   height: 40px;
   padding: 0px ${(props) => (props.menuOpen ? `24px` : `12px`)};
   border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
   audio{
      opacity:0;
   }
   .time {
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .sound_icon {
      margin-left: auto;
      font-size: 19px;
      display: flex;
      position: relative;
      cursor: pointer;
      .pulseSvg {
         position: absolute;
         top: 0;
         left: 0;
         transition: all 0.2s ease;
         animation: ${pulseSound} 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
         color: ${(props) => props.theme.mainColor};
      }
      svg {
         color: ${(props) => props.theme.lightTextColor};
      }
      &:hover {
         svg {
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
   .left {
      display: flex;
      align-items: center;
      gap: 8px;
      .dot_parent {
         width: 9px;
         height: 9px;
         border-radius: 50%;
        
         .dots {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background-color: #5dd84c;
            animation: ${pulse} 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
         }
      }
      .connected{
         background-color: #5dd84c;
      }
      .disconnected{
         background-color: ${(props) => props.theme.dangerColor};
         .dots{
            background-color: ${(props) => props.theme.dangerColor};
         }
      }
   }
`
