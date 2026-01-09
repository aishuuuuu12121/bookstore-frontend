import React from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAllBookAPI } from '../../services/allAPIs';

function AllBooks() {
  // to get token
  const [token,setToken]=useState('')
useEffect(()=>{
  
  setToken(sessionStorage.getItem("token"))
},[])
 // 3 a state for assigning api data
  const[allBooks,setAllBooks]=useState([])
// 1  function for api call
   const getAllBooks=async()=>{
    try {
          const reqHeader = {
      Authorization:`Bearer ${token}`
    }
      const result=await getAllBookAPI(reqHeader)
      console.log(result);
      setAllBooks(result.data)
    
    } catch (error) {
      console.log("error"+error);
      
    }
   }
console.log(allBooks);


   // 2 to excute api function we need useEffecet
      useEffect(()=>{
    getAllBooks()
   },[token])

  return (
    <div>
   <Header/>

   {!token?(
          <div className="h-screen flex justify-center items-center">
        <div className="text-center  p-10 rounded-2xl shadow-2xl">
          <h1 className="text-4xl font-bold text-red-600 mb-4">
            You must login first
          </h1>
          <p className="text-xl text-gray-700">
            Please <a href="./login">login</a> to view our book collections.
          </p>
        </div>
      </div>
   ):
   (
      <div>
        <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
   <section className='flex justify-center items-center'>
            
            <input type="text" placeholder='Search'  /> <Button className='!bg-amber-950'>Search</Button>
   </section>
   <section className='p-20'>
            <div class="flex ...">
  
  <div class="w-64 flex-none ...">
      <h1>Filters</h1>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Literary Fiction</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Philosophy</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor="">Thriller</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Romance</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Horror</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Auto/Biography</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Self-Help</label>
      </div>
      <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> Politics</label>
      </div>

     
 <div className='my-3'>
        <input type="radio" name="" id="" />
        <label htmlFor=""> No-filter</label>
      </div>
  </div>

  <div class="flex-1 ...">
      <div className='flex flex-wrap justify-evenly items-center'>
      {
        allBooks? allBooks.map(item=>(

                 <Link to={`/viewBook/${item._id}`}>
           <Card
      className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
      imgAlt="Meaningful alt text for an image that is not purely decorative"
      style={{
        height:'450px',
        backgroundColor:'wheat'
      }}  
    >
      <img src={item.imageUrl} style={{height:'300px',width:'300px'}}  alt="" />
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {item.title}
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        {item.abstract}
      </p>
    </Card>
       </Link>
        )):"API ERROR"
      }
         
      </div>

  </div>
</div>
   </section>

      </div>
   )}
   
   <BookStoreFooter/>
    </div>
  )
}

export default AllBooks