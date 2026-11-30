import axios from "axios";


 const baseUrl='http://localhost:8000/'

export const getCategories=async ()=>{
    try {
        const resp=await axios.get(baseUrl+'categories')
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}

export const getProductsByCateg=async (categId)=>{
    try {
        const resp=await axios.get(baseUrl+`products/${categId}`)
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}

export const getProducts=async ()=>{
    try {
        const resp=await axios.get(baseUrl+`products`)
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}
export const getSearchedProducts=async (searchedText)=>{
    try {
        const resp=await axios.get(baseUrl+`search/${searchedText}`)
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}
export const getCart=async ()=>{
    try {
        const resp=await axios.get(baseUrl+`cart`)
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}

export const addToCart=async (productId,qty)=>{
    const newCartItem={productId,qty}
    console.log(newCartItem);
    
    try {
        const resp=await axios.post(baseUrl+`cart`,newCartItem)
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}

export const deleteProductFromCart=async (productId=null)=>{
    console.log(productId);
    let resp
    try {
        if(productId){
            resp=await axios.delete(baseUrl+`cart/${productId}`)
        }else{
            resp=await axios.delete(baseUrl+`cart`)
        }       
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}
export const updateCart=async (productId,qty)=>{
    console.log(productId);
    
    try {
        const resp=await axios.patch(baseUrl+`cart/${productId}`,{qty})
        return resp.data
    } catch (error) {
        console.log(error);
        
    }

}