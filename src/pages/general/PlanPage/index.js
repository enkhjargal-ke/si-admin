import { HeadTitle } from 'miscs/elements/Styles'
import React from 'react'
import styled from 'styled-components'
import PlanComponent from '../components/PlanComponent'

const Plan = () => {
  const data = [
    {
      planName: "Basic",
      name: 'Энгийн',
      price: "500.000₮",
      deadline: '1 сарын эрх',
      features: [
        "Web builder",
        "SEO"
      ]
    },
    {
      planName: "Standart",
      name: 'Стандарт',
      price: "700.000₮",
      deadline: '1 сарын эрх',
      features: [
        "Web builder",
        "SEO",
        "Онлайн захиалга",
        "Хэрэглэгчийн удирдлага",
        "Төлбөрийн шийдлүүд",
        "Сургалт, тусламж, засвар үйлчилгээ"
      ]
    },
    {
      planName: "Premium",
      name: 'Премиум',
      price: "1.000.000₮",
      deadline: '1 сарын эрх',
      features: [
        "Web builder",
        "SEO",
        "Онлайн захиалга",
        "Хэрэглэгчийн удирдлага",
        "Төлбөрийн шийдлүүд",
        "Сургалт, тусламж, засвар үйлчилгээ",
        "Хямдрал & купон",
        "Бэлгийн карт",
        "Тайлан анализ"
      ]
    }
  ]
  return (
    <Container>
      <HeadTitle>
        <div className='text'>Plan</div>
      </HeadTitle>
      <div className='plans'>
        {data.map((plan, i) => (
          <div className='plan' key={i}>
            <PlanComponent data={plan} />
          </div>
        ))}
      </div>
    </Container>
  )
}

export default Plan

const Container = styled.div`
.plans{
  width: 100%;
  gap: 30px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  .plan{
    width: 100%;
  }
}
`