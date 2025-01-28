import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Checkbox, SelectInput, PriceRanger, Skeleton, Label } from 'components/custom'
import styled from 'styled-components'
import { VscFilter } from 'react-icons/vsc'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'

const initial = {
   category: '',
   category_depth1: '',
   collection: '',
   brand: '',
   max_price: 0,
   min_price: 0,

   max_stock: 0,
   min_stock: 0,
   // category_depth2: '',
   // stock:''
}

const FilterComponent = ({ filters, setFilters, category, setIsOpen, prodProperties, filterAsset, brands, prodLoading, aggregations, isInventory }) => {
   const [propFilter, setPropFilter] = useState([])
   const { control, reset, watch, setValue } = useForm({ mode: 'onChange', defaultValues: initial })

   const { data: properties } = useQuery({
      queryKey: [qKey.property],
      queryFn: () => request({ mainUrl: window.urls.product, url: 'property' }),
   })

   // useEffect(()=>{
   //    if(!prodLoading){
   //       setValue('max_price', aggregations?.max_price?.max_price?.value)
   //       setValue('min_price', aggregations?.min_price?.min_price?.value)
   //    }
   // },[filters.category, prodLoading])

   useEffect(() => {
      if (Object.keys(filters)?.length > 2) {
         reset(filters)
      }

      if (filters.properties) {
         const parsed = JSON.parse(filters.properties)
         const temp = Object.keys(parsed)?.map((item) => {
            return { key: item?.replace(/\[\d+\]/g, ''), [item?.replace(/\[\d+\]/g, '')]: parsed[item] }
         })
         setPropFilter(temp)
      }

      if (filters?.max_price) {
         setValue('max_price', aggregations?.max_price?.max_price?.value)
         setValue('min_price', aggregations?.min_price?.min_price?.value)
      }

      if (filters?.max_stock) {
         setValue('max_stock', filters?.max_stock)
         setValue('min_stock', filters?.min_stock)
      }
   }, [])

   const initialMinMax = () => {
      delete filters?.['max_stock']
      delete filters?.['min_stock']
      delete filters?.['max_price']
      delete filters?.['min_price']
      setValue('max_stock', 0)
      setValue('min_stock', 0)
      setValue('max_price', 0)
      setValue('min_price', 0)
   }

   // useEffect(() => {

   // }, [filters?.category, filters?.brand, category?.category_depth1])

   const filterProducts = () => {
      let propValues = {}
      const grouped = Object.groupBy(propFilter, ({ key }) => key)
      Object.keys(grouped)?.forEach((item) => {
         grouped[item]?.forEach((el, index) => {
            propValues[`${el.key}[${index}]`] = el[el.key]
         })
      })

      setFilters({ ...filters, properties: JSON.stringify(propValues) })
      setIsOpen(false)
   }

   const grouped = Object.groupBy(prodProperties, ({ parent_key }) => parent_key)

   const fitSelectIn = (cat) => {
      return (
         cat?.children?.buckets?.map((item) => {
            return { doc_count: item.doc_count, value: item.key, label: filterAsset?.category?.find((el) => el.path === item.key)?.label }
         }) ?? []
      )
   }

   const onAfterChange = (values, type) => {
      setValue(`min_${type ?? `price`}`, values?.at(0))
      setValue(`max_${type ?? `price`}`, values?.at(1))
      setFilters({ ...filters, [`min_${type ?? `price`}`]: values?.at(0), [`max_${type ?? `price`}`]: values?.at(1) })
   }

   // const onAfterChangeSoock = (values) => {
   //    setValue('min_price', values?.at(0))
   //    setValue('max_price', values?.at(1))
   //    setFilters({ ...filters, min_price: values?.at(0), max_price: values?.at(1) })
   // }

   return (
      <StyledFilterContent>
         <div>
            <SelectInput
               label="Ангилал"
               control={control}
               name="category"
               options={fitSelectIn(category?.depth0)}
               components={{ Option: CustomOption }}
               onChange={(props) => {
                  initialMinMax()
                  setValue('category_depth1', '')
                  delete filters?.['category_depth1']

                  if (!props?.value) {
                     delete filters?.['category']
                     setFilters({ ...filters })
                     return
                  }

                  setFilters({ ...filters, category: props?.value })
               }}
            />

            {category?.depth1?.children?.buckets?.length > 0 && (
               <SelectInput
                  label="Дэд ангилал"
                  control={control}
                  name="category_depth1"
                  options={fitSelectIn(category?.depth1)}
                  components={{ Option: CustomOption }}
                  onChange={(props) => {
                     initialMinMax()
                     if (!props?.value) {
                        delete filters?.['category_depth1']
                        setFilters({ ...filters })
                        return
                     }
                     setFilters({ ...filters, category_depth1: props?.value })
                  }}
               />
            )}

            {/* {category?.depth2?.children?.buckets?.length > 0 && (
               <SelectInput
                  label="Дэд ангилал / Дэд ангилал"
                  control={control}
                  name="category_depth1"
                  options={fitSelectIn(category?.depth2)}
                  components={{ Option: CustomOption }}
               />
            )} */}

            <SelectInput
               label="Брэнд"
               control={control}
               name="brand"
               options={brands
                  ?.map((item) => {
                     return {
                        doc_count: item.doc_count,
                        value: filterAsset?.brand?.find((el) => el.key === item.key)?.value,
                        label: filterAsset?.brand?.find((el) => el.key === item.key)?.label,
                        image: filterAsset?.brand?.find((el) => el.key === item.key)?.image,
                     }
                  })
                  ?.filter((item) => !!item.label)}
               components={{ Option: CustomOption }}
               onChange={(props) => {
                  initialMinMax()
                  if (!props?.value) {
                     delete filters?.['brand']
                     setFilters({ ...filters })
                     return
                  }
                  setFilters({ ...filters, brand: props?.value })
               }}
            />

            {isInventory && aggregations?.min_stock?.min_stock?.value !== aggregations?.max_stock?.max_stock?.value ? (
               prodLoading ? (
                  <Skeleton height="50px" width="100%" />
               ) : (
                  <StyledPriceRange>
                     <Label label="Үлдэгдлээр шүүх" />
                     <PriceRanger
                        isNotPrice
                        min={aggregations?.min_stock?.min_stock?.value}
                        max={aggregations?.max_stock?.max_stock?.value}
                        value={[watch('min_stock'), watch('max_stock')]}
                        onAfterChange={(value) => onAfterChange(value, 'stock')}
                     />
                  </StyledPriceRange>
               )
            ) : null}

            {/* <SelectInput label="Коллекц" control={control} name="collection" options={collection} /> */}

            {aggregations?.min_stock?.min_stock?.value !== aggregations?.max_stock?.max_stock?.value ? (
               prodLoading ? (
                  <Skeleton height="50px" width="100%" />
               ) : (
                  <StyledPriceRange>
                     <Label label="Үнийн дүнгээр шүүх" />
                     <PriceRanger
                        min={aggregations?.min_price?.min_price?.value}
                        max={aggregations?.max_price?.max_price?.value}
                        value={[watch('min_price'), watch('max_price')]}
                        onAfterChange={onAfterChange}
                     />
                  </StyledPriceRange>
               )
            ) : null}

            <StyledProperties>
               {prodLoading ? (
                  <Skeleton range={10} height="30px" width="100%" styles={{ marginBottom: '8px' }} />
               ) : (
                  Object.keys(grouped)
                     ?.map((item) => ({ key: item, values: grouped[item] }))
                     .map((item, index) => {
                        const found = properties?.find((prop) => prop?._source?.key === item.key)?._source
                        return (
                           <div className="items" key={index}>
                              <p className="title">{found?.label}</p>
                              {item?.values?.map((el, ind) => {
                                 return (
                                    <div className="value_items" key={ind}>
                                       <Checkbox
                                          onChange={(event) => {
                                             setPropFilter((prev) =>
                                                event
                                                   ? [...prev, { [item?.key]: el.value, key: item?.key }]
                                                   : prev?.filter((elem) => {
                                                        return elem[elem.key] !== el.value
                                                     })
                                             )
                                          }}
                                          checked={propFilter?.some((elem) => elem.key === item?.key && elem[elem.key] === el.value)}
                                          size="sm"
                                          label={el.value}
                                       />

                                       <span>{el.doc_count}</span>
                                    </div>
                                 )
                              })}
                           </div>
                        )
                     })
               )}
            </StyledProperties>
         </div>
         <Button disabled={propFilter?.length === 0} sizes="lg" fullradius onClick={filterProducts} width="100%">
            <VscFilter /> Үзүүлэлтээр шүүх
         </Button>
      </StyledFilterContent>
   )
}

export default FilterComponent

import { components } from 'react-select'

const CustomOption = ({ ...props }) => {
   return (
      <components.Option {...props}>
         <StyledOption>
            <div className="label_section">
               {props.data?.image && <img src={props.data?.image} alt={props.data?.label} />} {props.data?.label}
            </div>{' '}
            <span>{props.data?.doc_count}</span>
         </StyledOption>
      </components.Option>
   )
}

const StyledPriceRange = styled.div`
   padding: 46px 34px;
   padding-top: 36px;
   margin-top: 30px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   border-radius: 8px;
   position: relative;
   .label {
      position: absolute;
      top: -9px;
      left: 12px;
      background-color: ${(props) => props.theme.boxBackground};
      padding: 0px 10px;
   }
`

const StyledOption = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   .label_section {
      display: flex;
      align-items: center;
      gap: 6px;
      img {
         width: 12px;
         height: 12px;
         border-radius: 2px;
      }
   }
`

const StyledProperties = styled.div`
   padding-bottom: 50px;
   padding-top: 20px;
   .items {
      margin-bottom: 10px;
      .title {
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         margin-bottom: 10px;
      }
      .value_items {
         margin-bottom: 8px;
         display: flex;
         justify-content: space-between;
         gap: 10px;
      }
   }
`

const StyledFilterContent = styled.div`
   padding: 14px 34px;
   display: flex;
   flex-direction: column;
   justify-content: space-between;
   height: 100%;
   .am_btn {
      position: sticky;
      bottom: 25px;
   }
   .row {
      margin-bottom: 25px;
   }
`
