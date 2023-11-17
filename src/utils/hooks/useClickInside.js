import { useEffect } from 'react';
function useClickInside(ref, callback) {
   useEffect(() => {
      function handleClickAway(event) {
         //  if (event.target.classList.contains('clickable')) {
         //     callback(true);
         //     return
         //  }
      
         if (ref.current && !ref.current.contains(event.target)) {
            callback(false);
         } else {
            callback(true);
         }
      }
      document.addEventListener('mousedown', handleClickAway);
      return () => {
         document.removeEventListener('mousedown', handleClickAway);
      };
   }, [ref]);
}
export default useClickInside;
