import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { DayPicker } from 'react-day-picker'
import { Popover, Button, Checkbox } from 'components/custom'
import { mn } from 'date-fns/locale'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import { Date as DateSvg } from 'components/custom/assets/svgs'
import { format, formatISO, startOfDay, endOfDay, setDefaultOptions, getYear } from 'date-fns'
import { useForm } from 'react-hook-form'
import { CgDanger } from 'react-icons/cg'

setDefaultOptions({ locale: mn })
import { getDefault } from './index'

const PRESETS = [
   { name: 'today', label: 'Өнөөдөр' },
   { name: 'last7', label: 'Сүүлийн 7-хоног' },
   { name: 'last14', label: 'Сүүлийн 14-хоног' },
   { name: 'last30', label: 'Сүүлийн 30-хоног' },
   { name: 'lastMonth', label: 'Сүүлийн сар' },
]

const DahsboardHeader = () => {
   const [isOpen, setIsOpen] = useState(false)
   const { dates, setDates } = useDateForDashboard()
   const { watch, setValue, reset } = useForm({
      defaultValues: {
         start: '',
         end: '',
         preset: '',
         month: '',
      },
   })

   useEffect(() => {
      if (!dates.start && !dates.end) {
         setDates(getDefault())
      }
   }, [])

   useEffect(() => {
      reset(dates)
   }, [isOpen, dates.start, dates.end])

   const getPresetRange = (presetName) => {
      const preset = PRESETS.find(({ name }) => name === presetName)
      if (!preset) throw new Error(`Алдаатай: ${presetName}`)
      const from = new Date()
      const to = new Date()

      switch (preset.name) {
         case 'today':
            from.setHours(0, 0, 0, 0)
            to.setHours(23, 59, 59, 999)
            break
         case 'last7':
            from.setDate(from.getDate() - 6)
            from.setHours(0, 0, 0, 0)
            to.setHours(23, 59, 59, 999)
            break
         case 'last14':
            from.setDate(from.getDate() - 13)
            from.setHours(0, 0, 0, 0)
            to.setHours(23, 59, 59, 999)
            break
         case 'last30':
            from.setDate(from.getDate() - 29)
            from.setHours(0, 0, 0, 0)
            to.setHours(23, 59, 59, 999)
            break
         case 'lastMonth':
            from.setMonth(from.getMonth() - 1)
            from.setDate(1)
            from.setHours(0, 0, 0, 0)
            to.setDate(0)
            to.setHours(23, 59, 59, 999)
            break
      }
      return { from, to }
   }

   const setPreset = (preset) => {
      if (!preset) {
         return
      }
      const range = getPresetRange(preset)
      setValue('start', formatISO(startOfDay(range.from), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
      setValue('end', formatISO(endOfDay(range.to), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
      setValue('preset', preset)
      setValue('month', range.from)
   }

   return (
      <StyledHeader>
         {/* <div className="text">Хянах самбар</div> */}
         <div className="right_sector">
            {watch('start') && watch('end') && (
               <Popover
                  align="end"
                  side="bottom"
                  sideOffset={10}
                  open={isOpen}
                  onOpenChange={setIsOpen}
                  content={
                     <StyledDatePick>
                        <div className="main_sector">
                           <div className="action_of_calendar">
                              <div className="values_of_tempdate">
                                 <div className="date_label">
                                    <span>{watch('start')?.slice(0, 10)}</span>
                                    <span>-</span>
                                    <span> {watch('end')?.slice(0, 10)}</span>
                                 </div>
                                 <div className="warn_text">
                                    <CgDanger /> 30 - хоногоос дээш сонгох боломжгүй
                                 </div>
                              </div>
                              <div className="custom_picker">
                                 <DayPicker
                                    mode="range"
                                    // hideNavigation
                                    captionLayout="dropdown-buttons"
                                    locale={mn}
                                    numberOfMonths={2}
                                    month={watch('month')}
                                    onMonthChange={(value) => setValue('month', value)}
                                    fromYear={2019}
                                    toYear={getYear(new Date())}
                                    disabled={[{ after: new Date() }]}
                                    defaultMonth={watch('start')}
                                    // max={31}
                                    formatters={{
                                       formatCaption: (month) => {
                                          return format(month, `y 'он' MMM`, { locale: mn })
                                       },
                                    }}
                                    selected={{ from: watch('start'), to: watch('end') }}
                                    onSelect={(value) => {
                                       setValue('preset', '')
                                       if (!value) {
                                          setValue('end', formatISO(endOfDay(watch('start')), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                          return
                                       }
                                       if (!value?.to) {
                                          setValue('start', formatISO(startOfDay(watch('end')), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                          return
                                       }

                                       setValue('start', formatISO(startOfDay(value.from), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                       setValue('end', formatISO(endOfDay(value.to), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                    }}
                                 />
                              </div>
                           </div>
                           <div className="period">
                              <div>
                                 <div className="title">Тогтмол</div>
                                 <div className="select_list">
                                    {PRESETS.map((preset) => (
                                       <Checkbox
                                          key={preset.name}
                                          checked={preset.name === watch('preset')}
                                          label={preset.label}
                                          onChange={(event) => {
                                             setPreset(event ? preset.name : undefined)
                                             // setValue('preset', event ? preset.name : '')
                                          }}
                                       />
                                    ))}
                                 </div>
                              </div>

                              <Button onClick={() => (setDates(watch()), setIsOpen(false))} className="select_button">
                                 Сонгох
                              </Button>
                           </div>
                        </div>
                     </StyledDatePick>
                  }
               >
                  <div className="date_select">
                     <div className="values">
                        {PRESETS.find((item) => item.name === watch('preset')) ? (
                           PRESETS.find((item) => item.name === watch('preset'))?.label
                        ) : (
                           <>
                              <span>{dates.start?.slice(0, 10)}</span>
                              <span>-</span>
                              <span> {dates.end?.slice(0, 10)}</span>
                           </>
                        )}
                     </div>

                     <DateSvg />
                  </div>
               </Popover>
            )}
         </div>
      </StyledHeader>
   )
}

export default DahsboardHeader

const StyledHeader = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   .text {
      font-size: 1.8rem;
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontBold};
   }
   .right_sector {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 18px;
      .date_select {
         width: 240px;
         height: 44px;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         cursor: pointer;
         padding: 10px 15px;
         display: flex;
         justify-content: space-between;
         border: 1px solid ${(props) => props.theme.borderColor};
         align-items: center;
         gap: 16px;
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontBold};
         color: ${(props) => props.theme.textColor};
         background-color: ${(props) => props.theme.boxBackground};
         .values {
            display: flex;
            gap: 6px;
         }
         &:hover {
            background-color: ${(props) => props.theme.inputBackground};
         }
         svg {
            color: ${(props) => props.theme.lightTextColor};
            font-size: 18px;
         }
      }
   }
`

export const StyledDatePick = styled.div`
   padding: 20px;
   .main_sector {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 25px;
      .action_of_calendar {
         display: flex;
         flex-direction: column;
         .values_of_tempdate {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            .warn_text {
               color: ${(props) => props.theme.danger};
               display: flex;
               align-items: center;
               gap: 8px;
               font-size: 11px;
               background-color: ${(props) => props.theme.lightMainColor};
               padding: 7px 14px;
               border-radius: ${(props) => props.theme.halfBorderRadius};
               font-weight: ${(props) => props.theme.fontBold};
               color: ${(props) => props.theme.lightTextColor};
               svg {
                  font-size: 18px;
               }
            }
            .date_label {
               padding: 8px 14px;
               display: flex;
               gap: 6px;
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
               border-radius: ${(props) => props.theme.halfBorderRadius};
               border: 1px solid ${(props) => props.theme.borderColor};
            }
         }

         .custom_picker {
            border: 1px solid ${(props) => props.theme.borderColor};
            border-radius: ${(props) => props.theme.halfBorderRadius};
            .rdp-day_range_middle {
               background-color: ${(props) => props.theme.lightMainColor};
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
               border-radius: 50%;
            }
            .rdp-button {
               margin: 2px;
            }
            .rdp-caption_label {
               font-size: ${(props) => props.theme.fs2};
            }
            .rdp-nav_button {
               width: 32px;
               height: 32px;
               color: ${(props) => props.theme.textColor};
               .rdp-nav_icon {
                  width: 11px;
                  height: 11px;
               }
            }
         }
      }

      .period {
         width: 170px;
         display: flex;
         flex-direction: column;
         align-items: space-between;
         justify-content: space-between;
         height: 100%;
         .title {
            font-size: 1.2rem;
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 18px;
         }
         .select_list {
            display: flex;
            flex-direction: column;
            gap: 10px;
         }
      }
   }
   .select_button {
      margin-left: auto;
   }
`
