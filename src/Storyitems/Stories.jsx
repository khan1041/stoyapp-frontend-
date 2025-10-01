






import React from 'react';
import { useUser } from '../context/userContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ShowStories from './ShowStories';
import Loading from '../pages/Loading';
function Stories() {
  const { posts } = useUser();
const navigate = useNavigate();
const token=localStorage.getItem("token")||false
console.log(token)
const {isAuth}=useUser()
console.log(isAuth)

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 ">

  <div>
    
      { posts.length>0?  <div className='sm:grid grid-cols-3 gap-4 mt-8'>
        {
        
       posts.map((product)=>(<ShowStories  key={product?._id} product={product} className="" />))
        }   </div>:<Loading/>}


  </div>

  
      


   
    
    </div>
  );
}

export default Stories;







