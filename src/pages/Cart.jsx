import React from 'react'
import { deleteProductFromCart, getCart, updateCart } from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { GrLinkNext } from "react-icons/gr";
import { GrLinkPrevious } from "react-icons/gr";
import { useNavigate } from 'react-router'

export const Cart = () => {
  const {cartItems,refreshCart}=useContext(CartContext)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)


  const navigate=useNavigate()
  
 /* const [cartItems, setCartItems] = useState(null)
cartItems && console.log(cartItems);

   useEffect(() => {
       getCart().then(setCartItems)
      }, [])*/

useEffect(() => {
  if (cartItems.length === 0 && message=='') {
    navigate('/')
  }
}, [cartItems,message])

  const handleDelete= async (productId) => {
    console.log(productId);
    
      try {
        const data = await deleteProductFromCart(productId)
        setMessage(data.msg)
        setError(false)
        // Frissítjük a Contextben tárolt kosarat
        refreshCart()
        } catch (error) {
        setMessage(error.response?.data?.msg || 'Hiba történt a törlés során!')
        setError(true)
      }
       setTimeout(() => setMessage(''), 3000)//továbbfejlesztés időzítő törlés...üzenet komponens!!
    }  

    const handleUpdate=async (productId,qty)=>{
      try {
        const data=await updateCart(productId,qty)
         setMessage(data.msg)
        setError(false)
        refreshCart()
      } catch (error) {
        setMessage(error.response?.data?.msg || 'Hiba történt a módosítás során!')
        setError(true)
      }
      setTimeout(() => setMessage(''), 3000)//továbbfejlesztés időzítő törlés...üzenet komponens!!
    }

  return (
    <section className="h-screen bg-gray-100 py-12 sm:py-16 lg:py-20">
  <div className="mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-center">
      <h1 className="text-2xl font-semibold text-gray-900">Kosár</h1>
    </div>

    <div className="mx-auto mt-8 max-w-2xl md:mt-12">
      <div className="bg-white shadow">
{cartItems && cartItems.length>0 && <div className="px-4 py-6 sm:px-8 sm:py-10">
          <div className="flow-root">
            <ul className="-my-8">
              {cartItems && cartItems.map(obj=>
              <li key={obj.id} className="flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0">
                <div className="shrink-0">
                  <img className="h-24 w-24 max-w-full rounded-lg object-cover" src={obj.thumbnail}/>
                </div>

                <div className="relative flex flex-1 flex-col justify-between">
                  <div className="sm:col-gap-5 sm:grid sm:grid-cols-2">
                    <div className="pr-8 sm:pr-5">
                      <p className="text-base font-semibold text-gray-900">{obj.title}</p>
                      <p onClick={()=>handleDelete(obj.id)} className="cursor-pointer mx-0 mt-1 mb-0 text-sm text-gray-400">❌</p>
                    </div>

                    <div className="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
                      <p className="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">${obj.price}</p>

                      <div className="sm:order-1">
                        <div className="mx-auto flex h-8 items-stretch text-gray-600">
                          <button className=" cursor-pointer flex items-center justify-center rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                            onClick={()=>handleUpdate(obj.id,-1)}>-</button>
                          <div className="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase transition">{obj.quantity}</div>
                          <button className="cursor-pointer flex items-center justify-center rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                             onClick={()=>handleUpdate(obj.id,1)}>+</button>
                        </div>
                      </div>
                    </div>
                  </div>                
                </div>
              </li>
              )}             
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm font-medium text-gray-900">Total</p>
            <p className="text-2xl font-semibold text-gray-900"><span className="text-xs font-normal text-gray-400">USD</span>
              {cartItems && cartItems.reduce((acc,obj)=>acc+obj.price*obj.quantity,0)}
            </p>
          </div>

          <div className="mt-6 text-center flex gap-2">
            <button onClick={()=>navigate('/products')}
              className="cursor-pointer group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800">
                <GrLinkPrevious/>Vásárlás folytatása 
            </button>
             <button  onClick={()=>handleDelete(null)}
              className="cursor-pointer group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800">
                Megrendelés <GrLinkNext/>
            </button>
          </div>
          
        </div>
     }
        {message && (
          <p className={error ? 'text-error' : 'text-success'}>
            {message}
          </p>
        )}
      </div>
    </div>
  </div>
  
        
</section>

  )
}


