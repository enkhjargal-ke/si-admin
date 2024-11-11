import * as React from 'react'
import { closestCenter, defaultDropAnimationSideEffects, DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Button from './Button'

function setRef(ref, value) {
   if (typeof ref === 'function') {
      ref(value)
   } else if (ref !== null && ref !== undefined) {
      ref.current = value
   }
}

function composeRefs(...refs) {
   return (node) => refs.forEach((ref) => setRef(ref, node))
}

function Sortable({
   value,
   onValueChange,
   collisionDetection = closestCenter,
   modifiers = [restrictToVerticalAxis, restrictToParentElement],
   strategy = verticalListSortingStrategy,
   onMove,
   children,
   overlay,
   ...props
}) {
   const [activeId, setActiveId] = React.useState(null)

   const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor), useSensor(KeyboardSensor))

   return (
      <DndContext
         modifiers={modifiers}
         sensors={sensors}
         onDragStart={({ active }) => setActiveId(active.id)}
         onDragEnd={({ active, over }) => {
            if (over && active.id !== over?.id) {
               const activeIndex = value.findIndex((item) => item.id === active.id)
               const overIndex = value.findIndex((item) => item.id === over.id)

               if (onMove) {
                  onMove({ activeIndex, overIndex })
               } else {
                  onValueChange?.(arrayMove(value, activeIndex, overIndex))
               }
            }
            setActiveId(null)
         }}
         onDragCancel={() => setActiveId(null)}
         collisionDetection={collisionDetection}
         {...props}
      >
         <SortableContext items={value} strategy={strategy}>
            {children}
         </SortableContext>
         {overlay ? <SortableOverlay activeId={activeId}>{overlay}</SortableOverlay> : null}
      </DndContext>
   )
}

const dropAnimationOpts = {
   sideEffects: defaultDropAnimationSideEffects({
      styles: {
         active: {
            opacity: '0.4',
         },
      },
   }),
}

function SortableOverlay({ activeId, dropAnimation = dropAnimationOpts, children, ...props }) {
   return (
      <DragOverlay dropAnimation={dropAnimation} {...props}>
         {activeId ? (
            <SortableItem value={activeId} asChild>
               {children}
            </SortableItem>
         ) : null}
      </DragOverlay>
   )
}

const SortableItemContext = React.createContext({
   attributes: {},
   listeners: undefined,
})

function useSortableItem() {
   const context = React.useContext(SortableItemContext)

   if (!context) {
      throw new Error('useSortableItem must be used within a SortableItem')
   }

   return context
}

const SortableItem = React.forwardRef(({ value, ...props }, ref) => {
   const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: value })

   const context = React.useMemo(
      () => ({
         attributes,
         listeners,
      }),
      [attributes, listeners]
   )
   const style = {
      width: '100%',
      opacity: isDragging ? 0.4 : undefined,
      transform: CSS.Translate.toString(transform),
      transition,
   }

   //    const Comp = asChild ? Slot : 'div';

   return (
      <SortableItemContext.Provider value={context}>
         <div ref={composeRefs(ref, setNodeRef)} style={style} {...props} />
         {/* className={cn(isDragging && 'cursor-grabbing', className)} */}
      </SortableItemContext.Provider>
   )
})
SortableItem.displayName = 'SortableItem'

const SortableDragHandle = React.forwardRef(({ ...props }, ref) => {
   const { attributes, listeners } = useSortableItem()
   //    className={cn('cursor-grab hover:bg-card-bg hover:shadow-sm', className)}
   return <Button variant="secondary" sizes="icon" ref={composeRefs(ref)} {...attributes} {...listeners} {...props} type="button" />
})


SortableDragHandle.displayName = 'SortableDragHandle'

export { Sortable, SortableDragHandle, SortableItem, SortableOverlay }
