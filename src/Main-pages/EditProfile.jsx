import axios from 'axios';
import React, { useState } from 'react';
import { BASE_Url } from '../Utils/constants';
import UserCard from './UserCard';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const EditProfile = ({user}) => {

  const navigate = useNavigate();
      const dispatch = useDispatch();
      const [FirstName,setFirstName] = useState(user.FirstName);
      const [LastName,setLastName] = useState(user.LastName);
      const [PhotoUrl, setPhotoUrl] = useState(user.PhotoUrl);
      const [About,setAbout] = useState(user.About);
      const [Age,setAge] = useState(user.Age || "");
      const [Gender,setGender] = useState(user.Gender || "");
      const [error, seterror] = useState("");
    //  const [toast, settoast] = useState(false);

      
      const SaveProfile = async () =>
        {
          seterror("");
          try{
            const res = await axios.patch(BASE_Url + '/Profile/Edit', {
                PhotoUrl :PhotoUrl,
                FirstName : FirstName,
                LastName : LastName,
                Age : Age,
                Gender : Gender,
                About :About
            },{
                withCredentials : true
            });
            window.location.reload();
          dispatch(res?.data?.data);
          
          //   settoast(true)
          // setTimeout(() => {
          //   settoast(false);
          // }, 3000);

          }catch(err){
            seterror(err.response.data);
          }
};
        
        return user && (
          <>
         


<div className='flex justify-center items-center '>
        
<div className='justify-center items-center mt-10'>
                <div className="card bg-base-200 w-96 shadow-sm">
                     <div className="card-body">
       <h2 className="card-title text-xl justify-center">EDIT PROFILE</h2>
            
      <div className='py-2'>
     <span className="lebel-text">FIRST NAME</span>
     <input type="text"
      className="input" 
      placeholder="FirstName"
      value={FirstName}
      onChange={(e) => setFirstName(e.target.value)} />
      </div>
            
     <div className='py-2'>
     <span className="lebel-text">LAST NAME</span>
     <input type="text"
      className="input" 
      placeholder="LastName"
      value={LastName}
      onChange={(e) => setLastName(e.target.value)} />
      </div>
            
            
<   div className='flex'>

           <div className='py-2 mr-4'>
             <span className="lebel-text">AGE</span>
             <input type="text"
              className="input" 
              placeholder="Age"
              value={Age}
              onChange={(e) => setAge(e.target.value)} />
              </div>

            <div className='py-2 '>
            <span className="lebel-text">GENDER</span>
            <input type="text"
             className="input" 
             placeholder="Gender"
             value={Gender}
             onChange={(e) => setGender(e.target.value)} />
             </div>
            
             
</div>


 <div className='py-2'>
  <span className="lebel-text">PHOTOURL</span>
  <input type="text"
   className="input" 
   placeholder="PhotoUrl"
   value={PhotoUrl}
   onChange={(e) => setPhotoUrl(e.target.value)} />
   </div>

     <div className='py-2'>
  <span className="lebel-text">ABOUT</span>
  <input type="text"
   className="input" 
   placeholder="About"
   value={About}
   onChange={(e) => setAbout(e.target.value)} />
   </div>
   
  <p className='text-red-600 '>{error}</p>
    <div className="card-actions justify-center ">
      <button className="btn btn-primary"
      onClick={SaveProfile}
     >Edit Completed</button>
    </div>
  </div>
</div>
      
      </div>
      <div className='ml-25'>
<UserCard user={{FirstName,LastName,Age,About,PhotoUrl,Gender}}/>
</div>
</div>

      {/* {settoast && (<div className="toast toast-top toast-center">
  <div className="alert alert-success">
    <span>Saved Profile Successfully.</span>
  </div>
</div> 
)}     */}
    </>
    );
}

export default EditProfile;