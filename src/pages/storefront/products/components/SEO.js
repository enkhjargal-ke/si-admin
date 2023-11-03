import React from 'react';
import styled from 'styled-components';

const SEO = ({ product }) => {
   let title = product?.title ? product?.title : `Бүтээгдэхүүний нэр`
   return (
      <StyledSeo>
         <div className="google_preview">
            <p className="item title">{title}</p>
            <p className="item link">https://siro-shop.mn/products/{title}</p>
            <p className="description">Шинээр ирсэн бараа бүтээгдэхүүний мэдээллийг хүлээн авах, урьдчилсан захиалга хийх</p>
         </div>
      </StyledSeo>
   );
};

export default SEO;

const StyledSeo = styled.div`
   .google_preview {
        .item{
            margin-bottom:4px;
        }
        .title{
            font-weight:500;
            color: #1a0dab;
            font-size: 1.225rem;
            line-height: 1.3125rem;
            overflow-wrap: break-word;
            word-break: break-word;
        }
        .link{
            color: #006621;
        }
        .description{
            word-wrap: break-word;
            color: #545454;
            line-height: 1.125rem;
        }
   }
`;
