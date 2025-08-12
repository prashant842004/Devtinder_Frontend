import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { BASE_Url } from '../Utils/constants';
import { Link, useNavigate } from 'react-router-dom';
import {removeUser} from "../Utils/UserSlice"


const Navbar = () => {

  const user = useSelector((store) => store.user );
  const dispatch = useDispatch();
  const navigate = useNavigate();


  
  const handlelogout = async () =>
  {
    try
    {
     await axios.post( BASE_Url + '/logout',
     {},
     {withCredentials : true,});
     dispatch(removeUser());
     return navigate("/login");
    }
     catch{
      // avnfonfvoifnvoiv
           }
  }

const Devtinderlogo = async () =>
{
  try {
    if(!user){
      return navigate("/login");
    }
    else{
      return navigate("/feed");
    }
  } catch (error) {
  }
};





const gotosetting = () =>
{
  
    navigate("/login");

}



    return (
      <>
            <div className="navbar bg-red-600 shadow-sm">
  <div className="flex-1 ml-10">
    <a onClick={Devtinderlogo} className="btn btn-ghost bold text-2xl">🧑‍💻 DEV-TINDER</a>
  </div>

   
    <div className="flex gap-2 mr-10">

      { !user && (<button onClick={gotosetting} className="btn bg-white text-black border-[#e5e5e5]">
  <svg aria-label="Email icon" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="black">
    <rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
    </svg>
  Login with Email
</button>)}


{  user && ( <div className=" flex flex-row dropdown  dropdown-end">
  <p className='ml-25 mr-7 mt-2 '>Welcome {user.FirstName} !!</p>
   <div 
    tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
   
        <div className="w-10 rounded-full ">
          <img
            alt="Tailwind CSS Navbar component"
            src={user.PhotoUrl}/>
        </div> 
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-10 w-52 p-2 shadow">
        <li>
          <Link  to='/Profile' className="justify-between">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li>
          <Link  to='/FirstPage' className="justify-between">
            Animation
          </Link>
        </li>
        <li><Link to='/Setting'>Settings</Link></li>
         <li><Link to='/Connections'>Connections</Link></li>
         <li><Link to='/Requests'>Requests</Link></li>
        <li>
          <a onClick={handlelogout}>Logout</a></li>
      </ul>
  </div> )}
    </div>  
</div>
       </> 
    );
}

export default Navbar;
