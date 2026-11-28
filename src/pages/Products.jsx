import { useParams } from 'react-router'
import { getProducts, getProductsByCateg } from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'
import { SearchForm } from '../components/SearchForm'

export const Products = () => {
  const { categoryId } = useParams()
  const [products, setProducts] = useState(null)
  const [searchedText, setSearchedText] = useState('')

  categoryId && console.log(categoryId);
  

    useEffect(() => {
      if(categoryId)  getProductsByCateg(categoryId).then(setProducts)
        else getProducts().then(setProducts)
    }, [categoryId])
products && console.log(products);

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
          <SearchForm  {...{searchedText,setSearchedText}}/>
        </>
            
        }
        <div className='flex flex-wrap gap-4 justify-center'>
        {products && products.map(obj=>
          <ProductCard key={obj.id} {...obj} filtered={categoryId? true:false}/>
        )}
        </div>
    </div>
  )
}