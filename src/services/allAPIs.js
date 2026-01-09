import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

// google login user
export const googleLoginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

// 3 ADD BOOK API
export const AddBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

// 4 GET ALL BOOK API
export const getAllBookAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks`,{},reqHeader)
}
// 5 GET HOME BOOK API
export const getHomeBookAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/getHomeBooks`,{},{})
}

// 6 GET VIEWBOOK API 
export  const ViewBookAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/ViewBook/${id}`,{},reqHeader)
}

