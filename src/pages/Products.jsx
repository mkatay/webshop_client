import { useParams } from 'react-router'
import { getProducts, getProductsByCateg, getSearchedProducts } from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'
import { SearchForm } from '../components/SearchForm'

export const Products = () => {
  const { categoryId } = useParams()
  const [products, setProducts] = useState(null)
  const [searchedText, setSearchedText] = useState('')
  const [message, setMessage] = useState('')

  categoryId && console.log(categoryId);
  
console.log(searchedText);

    useEffect(() => {
      //console.log(('nem fut le csak előszőr, amikor a komponens betöltődik'));   
      if(categoryId)  getProductsByCateg(categoryId).then(setProducts)
        else getProducts().then(setProducts)
    }, [categoryId])//nem, tesszük be a függőségi tömbbe a searchedText-t, mert akkor minden betű leütésekor menne a kérés a szerverre 

    const handleSearch=()=>{
      setProducts(null)
      setMessage(null)
      // getSearchedProducts(searchedText).then(setPtoducts)//nem biztos h működni fog, asszinkron művelet!!!
      getSearchedProducts(searchedText).then(data=>{
        setProducts(data)
        if(data.length==0 ) setMessage('Nincs találat!') 
        else setMessage('')
      })    
    }

const handleClearSearch = () => {
    setSearchedText('')
    setMessage('')
    getProducts().then(setProducts)
}
  return (
    <div>
        {products && products[0] && categoryId &&
          <h1 className="text-center mb-6">
             <span className="text-xl  uppercase font-bold">{products[0].categ_name} </span>
             <span>kategória termékei</span> 
          </h1>
        }
        {products && !categoryId &&
        <>
          <h1 className="text-center mb-6">Összes termék</h1>
          <SearchForm  {...{searchedText,setSearchedText,handleSearch,handleClearSearch}}/>
        </>
            
        }
       {message && <p className="text-center text-error my-6">{message}</p>}

        <div className='flex flex-wrap gap-4 justify-center'>
        {products && products.map(obj=>
          <ProductCard key={obj.id} {...obj} filtered={categoryId? true:false}/>
        )}
        </div>
    </div>
  )
}