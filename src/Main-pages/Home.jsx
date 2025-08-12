import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import Footer from '../Components/Footer';
import axios from 'axios';
import { BASE_Url } from '../Utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../Utils/UserSlice';

const Home = () => {

    const dispatch = useDispatch();
    const Navigate = useNavigate();
    const userdata = useSelector((store) =>store.user);

    const fetchUser = async () =>
    {
        try {
            const res = await axios.get(BASE_Url + "/Profile/View" , 
                {
                        withCredentials : true,
                });
                
                dispatch(addUser(res.data));
                        
        } catch (error) {
            if(error.status === 401){
                Navigate('/login');
            }
        }
    }

    useEffect(() =>{
        if(!userdata){
            fetchUser();
        }
    },[])


    return (
        <>
       <div className='w-full min-h-screen bg-pink-200 overflow-hidden '>  
            <Navbar/>
            <Outlet/>
          {/* <Footer />  */}
        </div>
         <Footer />  </>
         
    );
}

export default Home;
