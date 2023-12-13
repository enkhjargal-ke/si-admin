import React, { useEffect, useRef, useState } from 'react';
import MediaInp from 'pages/storefront/content/components/MediaInp';
import styled, { keyframes } from 'styled-components';

const ImagesAction = ({ product, setValue, onChange, errors }) => {
   const mainRef = useRef()
   const [active, setActive] = useState({ id: null, url: '' });

   const dragEnd = (_, images) => {
      if (images?.find((item) => item === '__')) {
         const finalDrop = images.map((item, index) => (index === images.findIndex((item) => item === '__') ? active.url : item));
         setValue('images', finalDrop);
      }
      setActive({ url: null });
      return;
   };

   const dragStart = (event, url) => {
      const { target } = event;
      setActive({ id: target.id, url: url });
   };

   const MainEnter = (e, images) => {
      e.preventDefault();
      if (!e.target.id) {
         return;
      }
      const filtered = images.filter((item) => item !== `__`).filter((item) => item !== active.url);
      const mapped = filtered.toSpliced(e.target.id - 1, 0, '__');
      setValue('images', mapped);

      return;
   };

   const onDrop = (_, images) => {
      const finalDrop = images.map((item, index) => (index === images.findIndex((item) => item === '__') ? active.url : item));
      setActive({ url: '' });
      setValue('images', finalDrop);
   };

   useEffect(() =>{
      if(errors?.image){
         mainRef.current.scrollIntoView()
      }
   },[errors?.image])

   return (
      <StyledImages className="wrappers">
         <div className="main_image" ref={mainRef}>
            <MediaInp
               width="100%"
               onChange={(name, value) => onChange(name, value?.url)}
               value={{ url: product.image }}
               register={{ name: 'image' }}
               
               // label="Үндсэн зураг"
               aspectRatio="1 / 1"
               errors={errors?.image}
            />
         </div>

         {product.images.map((item, ind) => {
            return (
               <DraggableImage
                  key={ind}
                  id={ind + 1}
                  draggable={true}
                  onDragEnter={(e) => MainEnter(e, product.images)}
                  onDragStart={(e) => dragStart(e, item)}
                  onDrop={(e) => onDrop(e, product.images)}
                  onDragEnd={(e) => dragEnd(e, product.images)}
                  onDragOver={(e) => e.preventDefault()}
               >
                  {item === '__' ? (
                     <div className="place_holders">
                        <img className="my_img" src={active?.url} alt="url" />
                     </div>
                  ) : (
                     <MediaInp
                        width={'100%'}
                        secondary
                        dragid={ind + 1}
                        dragActiveId={active.id}
                        aspectRatio="1 / 1"
                        register={{ name: item }}
                        onChange={(value, data) => {
                           if (!data) {
                              onChange(
                                 'images',
                                 product.images.filter((el) => el !== value)
                              );
                              return;
                           }
                           if (!product.images?.find((item) => item === data?.url)) {
                              onChange(
                                 'images',
                                 product.images.map((el) => (el !== value ? el : data?.url))
                              );
                           }
                        }}
                        value={{ url: item }}
                     />
                  )}
               </DraggableImage>
            );
         })}
         <MediaInp
            width="100%"
            register={{ name: 'images' }}
            onChange={(name, data) => {
               if (!product.images?.find((item) => item === data?.url)) {
                  onChange(name, [...product.images, data?.url]);
               }
            }}
            value={null}
            secondary
            aspectRatio="1 / 1"
         />
      </StyledImages>
   );
};

export default ImagesAction;

const StyledImages = styled.div`
   transition: all 0.3s ease;
   display: grid;
   grid-template-columns: repeat(4, 1fr);
   grid-auto-rows: minmax(100px, auto);
   gap: 20px;
   .main_image {
      grid-column: 1 / 3;
      grid-row: 1 / 3;
   }
`;
const animate = keyframes`
   from { border:2px dashed ${(props) => props.theme.mainColor}; }
   to { border:2px dashed transparent; }
`;

const DraggableImage = styled.div`
   position: relative;
   z-index: 2;
   transition: all 0.3s ease;
   cursor: grab;
   .place_holders {
      border: 2px dashed ${(props) => props.theme.mainColor};
      animation: ${animate} 0.7s ease infinite;
      position: absolute;
      z-index: 3;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      overflow: hidden;
      display: grid;
      place-items: center;
      .my_img {
         aspect-ratio: 1 / 1;
         opacity: 0.7;
         width: 90%;
         object-fit: cover;
         border-radius: ${(props) => props.theme.halfBorderRadius};
      }
   }
`;
