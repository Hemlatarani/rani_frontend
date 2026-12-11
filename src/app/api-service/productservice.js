// import axios from "axios";

// let getporduct=()=>{
//   return  axios.get('https://dummyjson.com/products')
// .then(res => res.data)
// .then((finalRes)=>finalRes.products);
// }
//  let apibaseurl=process.env.NEXT_PUBLIC_API_BASE_URL
// let singleProduct = (slug) =>{
//   console.log("slug received:", slug)
//   return axios.get(`${apibaseurl}product/product-details/${slug}`)
  
  
// .then(res => res.data)
// .then((finalRes)=> finalRes);
    
// }

// export {singleProduct}
import axios from "axios";

let apibaseurl = process.env.NEXT_PUBLIC_API_BASE_URL ||    
 "https://monsta-v1-backend.onrender.com/";


let singleProduct = async (slug) => {
    try {
        let url = `${apibaseurl}web/product/product-details/${slug}`;

        console.log("API URL:", url);
        console.log("Received Slug:", slug);

        let res = await axios.get(url);

        return res.data;
    }
    catch (error) {
        console.log("API ERROR:", error.response?.data);
        console.log("STATUS:", error.response?.status);
        throw error;
    }
};



export { singleProduct };