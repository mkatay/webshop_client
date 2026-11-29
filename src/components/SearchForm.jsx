import React from 'react'
import { IoMdSearch } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { MdClearAll } from "react-icons/md";

export const SearchForm = ({searchedText,setSearchedText,handleSearch,handleClearSearch}) => {
  return (
<div className='text-center pb-2'>
    <label className="input">

        <input type="search" required placeholder="Search by name or brand"
            value={searchedText} onChange={(e)=>setSearchedText(e.target.value)}/>
        <button
            className="btn btn-ghost btn-circle"
            disabled={searchedText.trim().length === 0}
            onClick={handleSearch}
        >
            <FaSearch size={16} />
        </button>

    </label>
    
          {searchedText && (
        <button
            className="btn btn-ghost"
            onClick={handleClearSearch}
            title="Keresés törlése"
        >
            <MdClearAll size={18} className='text-red-600'/>
        </button>
    )}
</div>
  )
}
