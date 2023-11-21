import React from 'react'
import styled, { keyframes } from 'styled-components'
import Ripple from './utils/Ripple'
import { Loading } from './assets/svgs'

// type NativeButtonProps = React.ComponentPropsWithoutRef<'button'>

// type ButtonRpops = NativeButtonProps & {
//    children: ReactNode
//    sizes?: 'sm' | 'md' | 'lg'
//    variant?: 'default' | 'primary'
//    hoverEffect?:'slide'
//    loading?: boolean
//    icon?: ReactNode
//    disabled?: boolean
//    className?: string
// }

// add secondondary next time !!!
const Button = ({ children, disabled = false, fullradius, variant, icon, loading, hoverEffect, sizes = 'md', className, ...props }) => {
   return (
      <ButtonStyle fullradius={fullradius} className={`am_btn ${className ?? ''}`}>
         <button
            disabled={loading || disabled}
            className={`button-size-${sizes} button-${variant} hover-${hoverEffect??''} ${loading ? `btn_loading` : ``}`}
            {...props}
         >
            {!loading && icon}
            {loading && <Loading />}
            {children}
            <Ripple />
         </button>
      </ButtonStyle>
   )
}

export default Button

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`

const ButtonStyle = styled.div`
   button {
      user-select: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      position: relative;
      overflow: hidden;
      padding: 0px 14px;
      outline: 0;
      border: 0;
      // box-shadow: 0 2px 0 rgba(55, 5, 255, 0.06);
      cursor: pointer;
      isolation: isolate;
      border: 1px solid ${(props) => props.theme.borderColor};
      border-radius:${({fullradius})=>fullradius?`50px`:``};
      font-weight:${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.mainColor};
      background-color: ${(props) => props.theme.boxBackground};
      &:hover {
         border: 1px solid ${(props) => props.theme.mainColor};
      }
      svg {
         fill: ${(props) => props.theme.mainColor};
         color: ${(props) => props.theme.mainColor};
         width: 18px;
         height:18px;
         font-size:30px;
      }
   }

   .button-default {
      color: ${(props) => props.theme.textColor};
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      &:hover {
         border: 1px solid ${(props) => props.theme.mainColor};
         color: ${(props) => props.theme.mainColor};
      }
      svg {
         fill: ${(props) => props.theme.textColor};
         color: ${(props) => props.theme.textColor};
      }
   }

   .button-primary {
      color: #fff;
      background-color: ${(props) => props.theme.mainColor};
      border: 1px solid ${(props) => props.theme.mainColor};
      &:hover {
         opacity: 0.85;
      }
      svg {
         fill: #FFF;
         color: #FFF;
      }
   }

   .btn_loading {
      opacity: 0.6;
      cursor: unset;
      svg {
         font-size: 16px;
         animation: ${rotate} 0.7s linear infinite;
      }
      &:hover {
         opacity: 0.6;
      }
   }

   .button-size-sm {
      font-size: ${(props) => props.theme.fs};
      height: 31px;
      svg {
         font-size: 13px;
      }
   }
   .button-size-md {
      height: 34px;
      font-size: ${(props) => props.theme.fs2};
      svg {
         font-size: 15px;
      }
   }
   .button-size-lg {
      height: 38px;
      font-size: ${(props) => props.theme.fs3};
      svg {
         font-size: 20px;
      }
   }
`
