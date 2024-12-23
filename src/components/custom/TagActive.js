import React from 'react'
import styled from 'styled-components'

const status = {
   inactive: {
      // title: 'Идэвхгүй',
      fontcolor: '#0c75af',
      border: '#b8e1ff',
      bgColor: '#eaf5ff',
   },
   active: {
      // title: 'Идэвхтэй',
      fontcolor: '#328048',
      bgColor: '#eafbe8',

      border: '#c6f0c2',
   },
   danger: {
      border: '#ffccc7',
      fontcolor: '#ff4d4f',
      bgColor: '#fff2f0',
   },
}

const TagActive = ({ isActive, children, fullRadius, className, icon, danger, onClick }) => {
   return (
      <StyledTag onClick={()=>onClick?.()} className={className} fullradius={fullRadius?.toString() ?? ''} stat={danger ? `danger` : isActive ? `active` : `inactive`}>
         {icon} {children}
      </StyledTag>
   )
}

export default TagActive

export const StyledTag = styled.span`
   padding: 0px 10px;
   border-radius: ${(props) => (props.fullradius ? `50px` : `4px`)};
   background-color: ${({ stat, theme }) => (theme.status === 'dark' ? '#181826' : status[stat]?.bgColor)};
   border: 1px solid ${({ stat }) => status[stat]?.border};
   color: ${({ stat }) => status[stat]?.fontcolor};
   font-size: 10px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   letter-spacing: 0.4px;
   line-height: 20px !important;
   display: flex;
   align-items: center;
   width: fit-content;
   gap: 5px;
   svg {
      font-size: 12px;
   }
`
