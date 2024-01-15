import React, { forwardRef } from 'react';
import styled, { keyframes } from 'styled-components';
import Ripple from './utils/Ripple';
import { Loading } from './assets/svgs';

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
// variant?: 'default' | 'primary' | 'secondary'
// danger
// add secondondary next time !!!

const Button = forwardRef(({ children, disabled = false, fullradius, variant = 'primary', danger, icon, loading, sizes = 'md', ...props }, ref) => {
      const clickDelay = (e) => {
         setTimeout(() => {
            props?.onClick?.(e);
         }, 100);
      };

      return (
         <ButtonStyle fullradius={fullradius?.toString()??''} className={`am_btn`} width={props.width}>
            <button
               disabled={loading || disabled}
               {...props}
               className={`button-size-${sizes} button-${variant} btn-${danger ? `danger` : ``} btn-${disabled ? `disabled` : ``} ${
                  loading ? `btn_loading` : ``
               } ${props.className ?? ``}`}
               onClick={clickDelay}
               type={props?.type ?? 'button'}
               ref={ref}
            >
               {!loading && icon}
               {loading && <Loading />}
               {children}
               <Ripple />
            </button>
         </ButtonStyle>
      );
   }
);

Button.displayName = 'Button';
export default Button;

export const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const ButtonStyle = styled.div`
   ${({ width }) => (width ? `width:${width};` : ``)}
   button {
      user-select: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      ${({ width }) => (width ? `width:${width};` : ``)}
      position: relative !important;
      overflow: hidden;
      padding: 0px 14px;
      outline: 0;
      border: 0;
      transition: all 0.3s ease;
      // box-shadow: 0 2px 0 rgba(55, 5, 255, 0.06);
      cursor: pointer;
      isolation: isolate;
      border: 1px solid ${(props) => props.theme.borderColor};
      border-radius: ${({ fullradius, theme }) => (fullradius ? `50px` : theme.halfBorderRadius)};
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.mainColor};
      background-color: ${(props) => props.theme.boxBackground};
      letter-spacing: 0.4px;
      height: 34px;

      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      max-width: 100%;

      &:hover {
         opacity: 0.8;
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         fill: ${(props) => props.theme.mainColor};
         color: ${(props) => props.theme.mainColor};
         width: 15px;
         height: 15px;
         font-size: 18px;
      }
      &:disabled,
      &[disabled] {
         cursor: not-allowed;
         border-color: ${(props) => props.theme.inputBackground} !important;
         color: ${(props) => props.theme.lightTextColor} !important;
         background-color: ${(props) => props.theme.sectionBorderColor} !important;
         box-shadow: none !important;
         opacity: 0.6;
      }
   }

   .button-default {
      color: ${(props) => props.theme.mainColor};
      border: 1px solid ${(props) => props.theme.borderColor};
      &:hover {
         color: ${(props) => props.theme.mainColor};
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         fill: ${(props) => props.theme.mainColor};
         color: ${(props) => props.theme.mainColor};
      }
   }

   .button-primary {
      color: #fff;
      background-color: ${(props) => props.theme.mainColor};
      border: 1px solid ${(props) => props.theme.mainColor};
      &:hover {
         opacity: 0.85;
         background-color: ${(props) => props.theme.mainColor};
      }
      svg {
         fill: #fff;
         color: #fff;
      }
   }

   .btn_loading {
      opacity: 0.6;
      cursor: not-allowed !important;
      svg {
         font-size: 16px;
         animation: ${rotate} 0.7s linear infinite;
      }
      &:hover {
         opacity: 0.6;
      }
   }

   .button-size-sm {
      font-size: 11px;
      height: 27px;
      svg {
         width: 15px;
         height: 15px;
         font-size: 13px;
      }
   }
   .button-size-md {
      height: 32px;
      font-size: ${(props) => props.theme.fs2};
      svg {
         width: 15px;
         height: 15px;
         font-size: 15px;
      }
   }
   .button-size-lg {
      height: 36px;
      font-size: ${(props) => props.theme.fs3};
      svg {
         font-size: 19px;
         width: 22px;
         height: 22px;
      }
   }

   .btn-danger {
      border-color: ${(props) => props.theme.borderColor} !important;
      color: ${(props) => props.theme.dangerColor} !important;
      background-color: ${(props) => props.theme.boxBackground} !important;
      svg {
         width: 16px;
         height: 16px;
         font-size: 14px;
         fill: ${(props) => props.theme.dangerColor} !important;
         color: ${(props) => props.theme.dangerColor} !important;
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover} !important;
      }
   }
`;
