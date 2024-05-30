import React, { useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { PiTranslate } from 'react-icons/pi'
import { getDefaultLang } from 'utils/request'
import axios from 'axios'
import { Loading } from 'components/custom'
import useClickInside from 'utils/hooks/useClickInside'
import RichText from 'pages/storefront/content/components/RichText'
import MediaIndex from 'siro-media-library'
// import { TextInput } from 'components/custom'

const TranslateInput = ({ Content, mutateLoading, rowSaveAction, type, ...props }) => {
   const boxref = useRef()
   const [active, setActive] = useState(false)
   useClickInside(boxref, (e) => setActive(e))

   return (
      <Container
         ref={boxref}
         active={active ? active?.toString() : ''}
         value={type === 'richtext' ? undefined : props.value === '' || props.value === 'null' || !props.value ? '' : props.value?.slice(0, 60)}
         pholder={type === 'richtext' ? undefined : props.pholder}
      >
         {mutateLoading && active && <Loading load={true} inside />}
         <Content active={active} {...props} />
         <div className={`action_parent ${active ? `active_parent` : ``}`}>
            {props.disabled ? (
               <div />
            ) : (
               <StyledButton onClick={() => rowSaveAction('auto')}>
                  <PiTranslate /> Авто орчуулга
               </StyledButton>
            )}
            <StyledButton onClick={() => rowSaveAction('manual')}>Хадгалах</StyledButton>
         </div>
      </Container>
   )
}

export default TranslateInput

const StyledButton = styled.button`
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: 10px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   border: 1px solid ${(props) => props.theme.borderColor};
   border-radius: 50px;
   padding: 3px 10px;
   color: ${(props) => props.theme.mainColor};
   cursor: pointer;
   background-color: ${({ theme }) => (theme.isDark ? theme.bgHover : theme.boxBackground)};
   svg {
      font-size: 14px;
   }
   &:hover {
      background-color: ${(props) => props.theme.inputBackground};
   }
`

const Container = styled.div`
   position: relative;
   &::before {
      content: '${(props) => (props.value ? props.value : props.pholder)}';
      position: absolute;
      top: 50%;
      left: 12px;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: ${(props) => (props.value ? props.theme.textColor : props.theme.lightTextColor)};
      font-size: ${(props) => props.theme.fs};
      opacity: ${(props) => (props.value ? `1` : `0.1`)};
      overflow: hidden;
      width: 90%;
      max-width: 90%;
      height: 100%;
      overflow: hidden;
      transform: translateY(-50%);
      display: ${(props) => (props.active ? `none` : `flex`)};
      align-items: center;
      cursor: text;
   }

   .action_parent {
      height: 0px;
      opacity: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0px 15px;
      transition: all 0.3s ease;
      user-select: none;

      /* &[data-state='active'] {
         height: 46px;
         opacity: 1;
      } */
   }
   .active_parent {
      height: 46px;
      opacity: 1;
   }
`

export const TextInput = ({ active, value, onChange, ...props }) => {
   const inpref = useRef()

   useMemo(() => {
      if (active) {
         inpref.current?.focus()
      }
   }, [active, inpref.current])

   if (!active) {
      return <StyledPlaceValue />
   }

   return (
      <StyledTextArea
         ref={inpref}
         value={value ?? ''}
         onChange={(e) => onChange(e.target.value)}
         datastate={active ? `active` : ``}
         rows="1"
         // placeholder={process.env.PUBLIC_URL + `/img/placeholder.jpeg` ?? ''}
         placeholder={props.pholder}
      />
   )
}

const StyledTextArea = styled.textarea`
   width: 100%;
   border: 1px solid transparent;
   border-style: none;
   border-radius: 4px;
   height: 0px;
   opacity: 0;
   margin: 0;
   transition: all 0.3s ease;
   resize: none;
   padding: 0px 17px;
   outline: 1px solid ${(props) => props.theme.borderColor};
   background-color: ${({ theme }) => (theme.isDark ? theme.inputBackground : theme.boxBackground)};
   color: ${(props) => props.theme.textColor};
   &:focus {
      outline: 1px solid ${(props) => props.theme.mainColor};
   }
   ::placeholder {
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      width: 100%;
      color: ${(props) => (props.theme.isDark ? `rgba(255,255,255,0.3)` : `rgba(0,0,0,0.3)`)};
   }
   ${(props) =>
      props.datastate === 'active'
         ? `
        transition: all 0.3s ease;
        padding: 10px 17px;
        height: 130px;
        opacity:1;
    `
         : ``}
`

export const ImageHolder = ({ url, padding, rowSaveAction, mutateLoading }) => {
   const [mediaOpen, setMediaOpen] = useState(false)

   function selectImage(data) {
      rowSaveAction(data)
      setMediaOpen(false)
   }

   return (
      <StyledImage padding={padding}>
         {mutateLoading && <Loading load={true} inside />}
         <img onClick={() => setMediaOpen(true)} src={url && url !== '' ? url : process.env.PUBLIC_URL + `/img/placeholder.jpeg`} alt="url" />
         <MediaIndex setImage={selectImage} open={mediaOpen} onCancel={() => setMediaOpen(false)} />
      </StyledImage>
   )
}

const StyledImage = styled.div`
   position: relative;
   padding: ${(props) => props.padding ?? `0px 0px`};
   img {
      cursor: pointer;
      width: 36px;
      height: 36px;
      object-fit: cover;
      border-radius: 50%;
   }
`

// export const ImageInput = ({ active, pholder, value, onChange }) => {
//    const [mediaOpen, setMediaOpen] = useState(false);
//    // const [image, setImage] = useState({});

//    if (!active) {
//       return <StyledPlaceValue />;
//    }

//    function selectImage(data){
//       // setImage(data)
//       // onChange(data)
//       setMediaOpen(false)
//    }

//    return (
//       <StyledMedia>
//          <MediaIndex
//             setImage={selectImage} open={mediaOpen} onCancel={() => setMediaOpen(false)}
//          />
//       </StyledMedia>
//    );
// };

// const StyledMedia = styled.div``;

export const RichTextEditor = ({ active, value, onChange }) => {
   // if (!active) {
   //    return <StyledPlaceValue />
   // }

   return (
      <>
         {active ? (
            <RichText
               setChange={(_, value) => onChange(value)}
               value={value}
               width="200px"
               // className="custom_richtext"
               labelClassName="custom_l"
            />
         ) : (
            <StyledFormat
               className="section_item"
               dangerouslySetInnerHTML={{
                  __html: value ?? '',
               }}
            />
         )}
      </>
   )
}

const StyledFormat = styled.div`
   padding: 18px;
`

const StyledPlaceValue = styled.div`
   width: 100%;
   height: 45px;
   padding: 10px 17px;
   display: flex;
   cursor: text;
   align-items: center;
   z-index: 0;
   position: relative;
   max-width: 95%;
   opacity: 0.7;
   color: ${(props) => props.theme.lightTextColor};
   font-size: ${(props) => props.theme.fs};
`

// eniig neg gazraas av
export async function autoTranslate(value, search, setAutoLoading) {
   setAutoLoading(true)
   const options = {
      method: 'POST',
      url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2', //detect
      headers: {
         'X-RapidAPI-Key': '07eaf9cee6mshce233c759cba485p1505cajsn82379565d005',
         'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com',
      },
      data: {
         q: { value },
         source: getDefaultLang(),
         target: search.secLang,
      },
   }

   const resdata = await axios.request(options)
   return resdata?.data?.data?.translations?.translatedText?.at(0) ?? ''
}
