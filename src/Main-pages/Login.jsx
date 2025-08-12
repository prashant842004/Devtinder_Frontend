import { useState } from 'react';
import Axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../Utils/UserSlice';
import { Link, useNavigate } from 'react-router-dom';
import { BASE_Url } from '../Utils/constants';

const Login = () => {
  
  const [Email,setEmailId] = useState("");
  const [Password,setPassword] = useState("");
  const [FirstName,setFirstName] = useState("");
  const [LastName,setLastName] = useState("");
  const [IsLoginForm,setIsLoginForm] = useState(true);
  const [error, seterror] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const HandleLogin = async () =>
  {
      try{
           const res = await Axios.post( BASE_Url + '/login' ,{
            Email : Email,
            Password: Password,
           },
          {
            withCredentials : true
          },          
        );
          dispatch(addUser(res.data));
          navigate("/feed");
          window.location.reload();
      }
      catch(err)
      {
        seterror(err?.response?.data || "something went wrong");
      }
  }


  const handleSignup = async() =>
  {
    try {
      const res = await Axios.post( BASE_Url + '/signup' ,{
            FirstName : FirstName,
            LastName: LastName,
            Email : Email,
            Password: Password,
           },
          {
            withCredentials : true
          },          
        );
          dispatch(addUser(res.data.data));
          return navigate("/Profile")
      
    } catch (err) {
        seterror(err?.response?.data || "something went wrong");
      
    }
  }
    return (
      <div className='flex justify-center items-center mt-15'>
             <div className="card bg-base-200 w-96 shadow-sm">
                  <div className="card-body">
    <h2 className="card-title text-xl justify-center"> {IsLoginForm ? "Login" : "Signup" }</h2>


{ !IsLoginForm && (<><div className='py-3'>
  <span className="lebel-text">FirstName</span>
  <input type="text"
   className="input" 
   placeholder=" "
   value={FirstName}
   onChange={(e) => setFirstName(e.target.value)} />
   </div>

<div className='py-3'>
  <span className="lebel-text">LastName</span>
  <input type="text"
   className="input" 
   placeholder=" "
   value={LastName}
   onChange={(e) => setLastName(e.target.value)} />
   </div>
   </>)}
   

   <div className='py-4'>
  <span className="lebel-text">Email ID</span>
  <input type="text"
   className="input" 
   placeholder=" "
   value={Email}
   onChange={(e) => setEmailId(e.target.value)} />
   </div>

   <div>
  <span className="lebel-text">Password</span>
  <input type="Password" 
  className="input"
   placeholder=" " 
   value={Password}
   onChange={(e) => setPassword(e.target.value)}
   />
   </div>
  <p className='text-red-600 m-4'>{error}</p>
    <div className="card-actions justify-center py-2">
      <button className="btn btn-primary"
      onClick={IsLoginForm ? HandleLogin : handleSignup}>
        { IsLoginForm ? "Login" :"Signup"}</button>
      </div>

      <p className='m-auto cursor-pointer' onClick={ () => setIsLoginForm((value) => !value)}>
        { IsLoginForm ? "New User ? Signup Here" : "Existing User ? Login Here" } </p>

  </div>
</div>
      
      </div>
  );
}

export default Login;
