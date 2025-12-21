import React from 'react'

export default function Pagination({ next, prev}) {
  return (
    <>
     {prev && <button onClick={prev} className='btn btn-sm btn-info my-3 mx-2'>Previous</button>}
     {next && <button onClick={next} className='btn btn-sm btn-info my-3 mx-2'>Next</button>}
    </>
  )
}
