import React from 'react'
import styled, { keyframes } from 'styled-components'
// import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from 'react-icons/hi2'
import { TooltipWithTrigger } from './custom'
import { useOrderNotify } from 'utils/hooks/useZustand'
// const notifType = {
//    new: 'new',
//    update: 'update',
// }

// import { IoMdNotificationsOutline } from 'react-icons/io'

const OrderStatus = ({ menuOpen }) => {
   // const audioRef =  document.getElementById("audio_tag");
   // const audioRef = React.useRef(null)
   const { isConnected, activeUserCount } = useOrderNotify()
   // const [ audio ] = useState(new Audio(`/voice/new.mp3`))
   // const [playing, setPlaying] = useState(false)

   // const AudioPlayer = async () =>{
   //    const audio = new Audio(`/voice/new.mp3`)
   //    await audio.play()
   // }

   // useEffect(() => {
   //    playing ? audioRef?.play() : audioRef?.pause()
   //    // if (!playing) {
   //       // audioRef?.pause()
   //       // audioRef?.play()
   //       // setOrder({ oneTimeSignal: false })
   //    // }
   // }, [playing])

   // useEffect(() => {
   //    audioRef?.addEventListener('ended', () => setPlaying(false))
   //    return () => {
   //       audioRef?.removeEventListener('ended', () => setPlaying(false))
   //    }
   // }, [])

   // useMemo(() => {
   //    if (!orderSoundOn) {
   //       setPlaying(false)
   //    }
   // }, [orderSoundOn])

   // useEffect(() => {
   //    if (oneTimeSignal && orderSoundOn) {
   //       setPlaying(true)

   //       // AudioPlayer()
   //       setTimeout(() => {
   //          setOrder({ oneTimeSignal: false })
   //       }, 5000)
   //    }
   // }, [oneTimeSignal])

   // useEffect(() => {
   //    if (orderInfo.length > 0) {
   //       setPlaying(true)
   //       setTimeout(() => {
   //          setPlaying(false)
   //       }, 3000)
   //    }
   // }, [orderInfo.length])

   return (
      <StyledStatus menuOpen={menuOpen ?? ''}>
         {/* <audio id="audio_tag" className="custom_audio" controls autoPlay={true} allow="autoplay">
            <source type="audio/mp3" src={`/voice/new.mp3`} />
         </audio> */}
         <div className="left">
            <TooltipWithTrigger content="Захиалга орж ирэх үед мэдэгдэл хүлээн авах суваг асаалттай эсэх">
               <div className={`dot_parent ${isConnected ? `connected` : `disconnected`}`}>
                  <div className="dots" />
               </div>
            </TooltipWithTrigger>

            <TooltipWithTrigger content="Админ дээр нэвтэрсэн нийт хэрэглэгчдийн тоо">
               <div className="user_sector">
                  {menuOpen && `Нэвтэрсэн хэрэглэгчид:`} <div className="user_count"> {activeUserCount}</div>
               </div>
            </TooltipWithTrigger>
         </div>
         {/* <TooltipWithTrigger content="Шинэ захиалга орж ирэхэд мэдэгдэл ирнэ">
            <div className="order_notification">
               <IoMdNotificationsOutline />
               {playing && <IoMdNotificationsOutline className="pulseSvg" />}
               {orderInfo.length > 0 && <div className="count">{orderInfo.length}</div>}
            </div>
         </TooltipWithTrigger> */}

         {/* <TooltipWithTrigger
            content={
               <StatusContent>
                  <div className="title">Дуу {orderSoundOn ? `нээлттэй` : `хаалттай`} </div>
                  <div className="description">Шинэ захиалга орж ирэх болон захиалгын төлөв өөрчлөгдөхөд дуу сонсогдохгүй</div>
                  {orderSoundOn && (
                     <div className="test_button">
                        <Button  onClick={() => (audioRef?.play(), setPlaying(true))} variant="secondary" sizes="sm">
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
         </TooltipWithTrigger> */}
      </StyledStatus>
   )
}

export default OrderStatus

// const StatusContent = styled.div`
//    display: flex;
//    flex-direction: column;
//    gap: 10px;
//    .title {
//       font-size: ${(props) => props.theme.fs2};
//       font-weight: ${(props) => props.theme.fontSemiBold};
//    }
//    .description {
//       font-size: 11px;
//    }
//    .test_button {
//       padding: 10px 0px;
//       display: flex;
//       justify-content: flex-end;
//       color: ${(props) => props.theme.mainColor};
//    }
// `

const pulse = keyframes`
    75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
`

const pulseSound = keyframes`
   75%, 100% {
    transform: scale(1.8);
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
   // .custom_audio {
   //    display: none;
   // }
   .user_sector {
      display: flex;
      align-items: center;
      font-size: 10px;
      gap: 4px;
      .user_count {
         font-weight: ${(props) => props.theme.fontBold};
         width: 20px;
         height: 20px;
         border: 1px solid ${(props) => props.theme.borderColor};
         border-radius: 50%;
         display: grid;
         place-items: center;
         position: relative;
         cusror: pointer;
      }
   }

   .order_notification {
      font-weight: ${(props) => props.theme.fontBold};
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      position: relative;
      border: 1px solid transparent;
      cusror: pointer;
      position: relative;
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
         border: 1px solid ${(props) => props.theme.borderColor};
      }
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 22px;
      }
      .pulseSvg {
         position: absolute;
         top: 0%;
         left: 0%;
         transition: all 0.2s ease;
         animation: ${pulseSound} 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
         color: ${(props) => props.theme.mainColor};
      }
      .count {
         position: absolute;
         top: -6px;
         right: -7px;
         width: 18px;
         height: 18px;
         background-color: ${(props) => props.theme.dangerColor};
         font-weight: ${(props) => props.theme.fontBold};
         font-size: ${(props) => props.theme.fs};
         border-radius: 50%;
         display: grid;
         place-items: center;
         color: #fff;
      }
   }

   // .sound_icon {
   //    margin-left: auto;
   //    font-size: 19px;
   //    display: flex;
   //    position: relative;
   //    cursor: pointer;
   //    .pulseSvg {
   //       position: absolute;
   //       top: 0;
   //       left: 0;
   //       transition: all 0.2s ease;
   //       animation: ${pulseSound} 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
   //       color: ${(props) => props.theme.mainColor};
   //    }
   //    svg {
   //       color: ${(props) => props.theme.lightTextColor};
   //    }
   //    &:hover {
   //       svg {
   //          color: ${(props) => props.theme.mainColor};
   //       }
   //    }
   // }

   .left {
      display: flex;
      align-items: center;
      gap: 14px;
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
      .connected {
         background-color: #5dd84c;
      }
      .disconnected {
         background-color: ${(props) => props.theme.dangerColor};
         .dots {
            background-color: ${(props) => props.theme.dangerColor};
         }
      }
   }
`
