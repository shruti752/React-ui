import React from 'react'

const Pagination = (props) => {
  return (
    <div className='flex justify-centre items-center p-4'>
      <button onClick={()=>{
          if(props.index>1){
         props.setIndex(props.index-1)
         props.setUserData([])
          }
      }} className='bg-amber-400 text-black rounded px-4 py-2 text-sm font-semibold active:scale-95'>Prev</button>
      <h2>Page {props.index}</h2>
     <button onClick={()=>{
          props.setIndex(props.index+1)
            props.setUserData([])
      }
      } className='bg-amber-400 text-black rounded px-4 py-2 text-sm font-semibold  active:scale-95'>Next</button>
     </div>
  )
}

export default Pagination
