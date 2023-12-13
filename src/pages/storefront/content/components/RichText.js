import styled from 'styled-components';
import React, { useState } from 'react';
// import { IoIosEye } from 'react-icons/io';
// import BlotFormatter from 'components/BlobFormatter';
// import MediaIndex from 'pages/media/MediaIndex';
import MediaIndex from 'siro-media-library';
import CkEditor from 'components/CkEditor';
import { Button } from 'components/custom';
import { BsImage } from 'react-icons/bs';
// import { Drawer } from 'antd';

const RichText = ({ setChange, name, label, value, width = null, labelClassName, ...props }) => {
   const [mediaOpen, setMediaOpen] = useState(false);

   const selectImage = (data) => {
      setMediaOpen(false);
      setChange(
         name,
         `${value} <figure class="image ck-widget ck-widget_selected ck-widget_with-resizer" contenteditable="false"><img src="${
            data.url
         }" alt="${
            data.alt ?? data.name
         }"><div class="ck ck-reset_all ck-widget__type-around"><div class="ck ck-widget__type-around__button ck-widget__type-around__button_before" title="Insert paragraph before block" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 8"><path d="M9.055.263v3.972h-6.77M1 4.216l2-2.038m-2 2 2 2.038"></path></svg></div><div class="ck ck-widget__type-around__button ck-widget__type-around__button_after" title="Insert paragraph after block" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 8"><path d="M9.055.263v3.972h-6.77M1 4.216l2-2.038m-2 2 2 2.038"></path></svg></div><div class="ck ck-widget__type-around__fake-caret"></div></div><div class="ck ck-reset_all ck-widget__resizer" style="height:1574px;left:0px;top:0px;width:728px;"><div class="ck-widget__resizer__handle ck-widget__resizer__handle-top-left"></div><div class="ck-widget__resizer__handle ck-widget__resizer__handle-top-right"></div><div class="ck-widget__resizer__handle ck-widget__resizer__handle-bottom-right"></div><div class="ck-widget__resizer__handle ck-widget__resizer__handle-bottom-left"></div><div class="ck ck-size-view" style="display: none;"></div></div></figure>`
      );
   };

   return (
      <Container {...props}>
         <LabelStyle className={labelClassName}>
            <div className="label">
               {label} {props?.action}
            </div>
            {/* {label ?? <div />} */}
            {props.isHide ? null : (
               <div className="ck_header">
                  <Button icon={<BsImage />} type="text" sizes="sm" onClick={() => setMediaOpen(true)}>
                     Зураг оруулах
                  </Button>
               </div>
            )}
         </LabelStyle>

         {props?.isHide ? null : (
            <>
               <CkEditor pholder={props.pholder} value={value} setChange={setChange} name={name} width={width} />
               <MediaIndex setImage={selectImage} open={mediaOpen} onCancel={() => setMediaOpen(false)} />
            </>
         )}
      </Container>
   );
};

export default RichText;

export const LabelStyle = styled.div`
   color: ${(props) => props.witherror ? props.theme.dangerColor : props.theme.lightTextColor};
   font-size: ${(props) => props.theme.fs2};
   margin-bottom: 10px;
   display: flex;
   align-items: center;
   justify-content: space-between;
   .label {
      display: flex;
      align-items: center;
      gap: 14px;
   }
   .ck_header {
      margin-bottom: 4px;
      button {
         height: 24px;
         font-size: 10px;
         padding: 0px 10px;
         border: 1px solid ${(props) => props.theme.borderColor};
         svg {
            width: 11px;
         }
      }
   }
`;

const Container = styled.div`
   position: relative;
   width: 100%;
   .ql-container {
      border-bottom-left-radius: 0.5em;
      border-bottom-right-radius: 0.5em;
      background: ${(props) => props.theme.inputBackground};
   }
   .ql-toolbar {
      display: block;
      background: #eaecec;
      border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
      border-top-right-radius: ${(props) => props.theme.halfBorderRadius};
   }
   .ck-editor__editable_inline {
      ul {
         padding: 0 30px !important;
      }
   }
   .ql-editor {
      min-height: 18em;
   }
`;
