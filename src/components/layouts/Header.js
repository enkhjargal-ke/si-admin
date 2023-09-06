import React from 'react'
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from "react-icons/ri"
import Button from 'components/library/Button';
import { Skeleton } from 'antd';

const Header = ({ title, onClick, btntext, isLoading, initialLoad, Icon, className }) => {
  return (
    <HeadTitle className={className}>
        {initialLoad ? <Skeleton.Input active size="large" shape="square" block /> : <div className='text'>{title}</div>} 
        <div className='addition'>
          {onClick && <Button loading={isLoading} type="primary" icon={Icon ? <Icon /> : <RiAddLine />} onClick={onClick}>{btntext??`Нэмэх`}</Button>}
        </div>
    </HeadTitle>
  )
}

export default Header