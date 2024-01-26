import React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
// import Loading from 'miscs/Loading';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import CustomEditor from 'ckeditor5-custom-build';
// const Editor = React.lazy(() => import('ckeditor5-custom-build'));
// import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import styled from 'styled-components';

const CkEditorComponent = ({ setChange, name, value, width = '180px' }) => {
   return (
      // <Suspense fallback={<Loading load={true} />}>
      <CkEditorStyle width={width}>
         <CKEditor
            editor={CustomEditor}
            data={value}
            // onReady={(editor) => {
            //    console.log(editor, "============>")
            //    // editor.ui.view.editable.element.style.minHeight = '500px';
            //    // You can store the "editor" and use when it is needed.
            //    // console.log('Editor is ready to use!', editor);
            // }}
            onChange={(_, editor) => {
               const data = editor.getData();
               // console.log({ event, editor, data });
               setChange(name, data);
            }}
            // onBlur={(event, editor) => {
            //    console.log('Blur.', editor);
            // }}
            // onFocus={(event, editor) => {
            //    console.log('Focus.', editor);
            // }}
         />
      </CkEditorStyle>
      // </Suspense>
   );
};

export default CkEditorComponent;

const CkEditorStyle = styled.div`
   padding-bottom: ${(props) => (props.withStyle ? `0px` : `20px`)};
   .ck-content {
      height: ${(props) => props.width ?? `300px`};
   }

   .ck {
      ${(props) => (props.theme.isDark ? `color:#577083;` : `color:${(props) => props.theme.lightTextColor} !important;`)}
   }

   // .ck-editor {
   //    .ck-editor__main {
   //       .ck-content {
   //          height: ${(props) => props.width ?? `300px`};
   //          span{
   //             color:${(props) => (props.theme.isDark ? `${props.theme.lightTextColor} !important` : `inheret`)};
   //          }
   //       }
   //    }
   // }
`;
