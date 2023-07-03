import React from 'react'
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from "react-icons/ri"
import Button from 'components/library/Button';

const Header = ({ title, onClick, btntext, isLoading }) => {
  return (
    <HeadTitle>
        <div className='text'>{title}</div>
        {onClick && <Button loading={isLoading} type="primary" icon={<RiAddLine />} onClick={onClick}>{btntext??`Нэмэх`}</Button>}
    </HeadTitle>
  )
}

export default Header