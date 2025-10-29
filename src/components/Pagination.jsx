import React, { useContext } from 'react'
import { useReducer } from 'react'
import { AppContext } from '../context/AppContext'

const Pagination = ({totalPages, page}) => {

    const {dispatch} = useContext(AppContext)

    const handleNextPage = ()=>{
        // setPage((prev) => prev + 1)
        dispatch({type : "NEXT_PAGE"})
    }
    const handlePrevPage = ()=>{
        // setPage((prev) => prev - 1)
        dispatch({type : "PREV_PAGE"})

    }
    
  return (
    <div className="pagination">
        <button disabled={page <= 1} onClick={handlePrevPage}>prev</button>
        <p>{page}  to {totalPages}</p>
        <button disabled= { page >= totalPages } onClick={handleNextPage}>next</button>
    </div>
  )
}

export default Pagination