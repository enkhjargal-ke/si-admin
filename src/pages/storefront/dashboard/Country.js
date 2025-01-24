// eslint-ignore-file
import React from 'react'
import { WorldMap } from 'react-svg-worldmap'
const Country = ({ data }) => {
   const stylingFunction = (context) => {
      const opacityLevel = 0.3 + (1.5 * (context.countryValue - context.minValue)) / (context.maxValue - context.minValue)
      return {
         fill: 'rgb(15, 98, 230)',
         fillOpacity: isNaN(opacityLevel) ? 0 : opacityLevel,
         stroke: 'rgb(15, 98, 230)',
         strokeWidth: 1,
         strokeOpacity: 0.2,
         cursor: 'pointer',
      }
   }
   return (
      <WorldMap
         // richInteraction
         backgroundColor={'#fff'}
         borderColor={'#000'}
         color={'rgb(15, 98, 230)'}
         tooltipBgColor={'#000'}
         valueSuffix="хэрэглэгчид"
         valuePrefix=":"
         size="xl"
         data={data?.map((item) => ({ country: item?.code, value: item?.uniq?.value })) ?? []}
         styleFunction={stylingFunction}
         frame={true}
         frameColor="#fff"
         type="tooltip"
      />
   )
}

export default Country
