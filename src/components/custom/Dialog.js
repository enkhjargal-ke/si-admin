import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import styled, { keyframes } from 'styled-components';
// import "./dialog.css"

// interface DialogProps {
//    children:ReactNode
//    title?:string
//    width?:number
//    open?:boolean
//    onOpenChange?:(open: boolean) => void
//    defaultOpen?:boolean
// }

const DialogCustom = ({ children, open, onCancel, defaultOpen, title, width = 300 }) => {
   return (
      <Dialog.Root open={open} onOpenChange={onCancel} defaultOpen={defaultOpen}>
         <Dialog.Portal>
            <DialogOverlay />
            <DialogContent width={width}>
               <div className="dialog_head">
                  <Dialog.Title className="dialog_title">{title ?? 'Гарчиг'}</Dialog.Title>
                  <Dialog.Close asChild>
                     <button className="IconButton">
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
                              fill="currentColor"
                              fillRule="evenodd"
                              clipRule="evenodd"
                           ></path>
                        </svg>
                     </button>
                  </Dialog.Close>
               </div>
               <div className="body_content">{children}</div>
            </DialogContent>
         </Dialog.Portal>
      </Dialog.Root>
   );
};

export default DialogCustom;

const overlayShow = keyframes`
    0% { opacity: 0; scale(0); }
    100% { opacity: 1; scale(1);}
`;
const contentShow = keyframes`
    0% { opacity: 0; transform: translate(-50%, -47%) scale(0.94); }
    100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
`;

const contentShow2 = keyframes`
    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -47%) scale(0.94); }
`;

const DialogOverlay = styled(Dialog.Overlay)`
   background-color: rgba(0, 0, 0, 0.4);
   position: fixed;
   // filter: blur(4px);
   inset: 0;
   animation: ${overlayShow} 150ms cubic-bezier(0.16, 1, 0.3, 1);
`;

const DialogContent = styled(Dialog.Content)`
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: 6px;
   box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   position: fixed;
   top: 50%;
   left: 50%;
   transform: translate(-50%, -50%);
   min-width: 200px;
   width: ${(props) => `${props.width}px`};
   overflow: hidden;
   &[data-state='open'] {
      animation: ${contentShow} 150ms cubic-bezier(0.16, 1, 0.3, 1);
   }
   &[data-state='closed'] {
      animation: ${contentShow2} 150ms cubic-bezier(0.16, 1, 0.3, 1);
   }
   &:focus {
      outline: none;
   }
   .body_content {
      padding: 25px;
      max-height: 80dvh;
      max-width: 90dvh;
      overflow-y: scroll;
      overflow-x: hidden;
   }
   .dialog_head {
      padding: 25px;
      padding: 18px 30px 25px 25px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      .dialog_title {
         margin: 0;
         font-size: ${(props) => props.theme.fs4};
         color: ${(props) => props.theme.textColor};
         font-weight: ${(props) => props.theme.fontBold};
      }
      .IconButton {
         cursor: pointer;
         border-radius: 50px;
         display: flex;
         justify-content: center;
         align-items: center;
         padding: 3px;
         position: absolute;
         top: 8px;
         right: 8px;
         background-color: ${(props) => props.theme.bgHover};
         svg {
            width: 19px;
            height: 19px;
            color: ${(props) => props.theme.lightTextColor};
         }
         &:hover {
            background-color: ${(props) => props.theme.inputBackground};
            svg {
               color: ${(props) => props.theme.textColor};
            }
         }
      }
   }
`;
