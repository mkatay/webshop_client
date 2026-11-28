import React from 'react'
import { IoMdSearch } from "react-icons/io";
import { FaSearch } from "react-icons/fa";

export const SearchForm = ({searchedText,setSearchedText}) => {
  return (
<div className='text-center pb-2'>
    <label className="input">

        <input type="search" required placeholder="Search by name or brand" />
        <FaSearch size={14}/>
    </label>
</div>
  )
}
