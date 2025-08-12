// import React from 'react';
import { useSelector } from 'react-redux';
import EditProfile from './EditProfile';
// import { useDispatch } from 'react-redux';
// import { addUser } from '../Utils/UserSlice';

// const Profile = () => {
// //  const dispatch = useDispatch();
//     const userdata = useSelector((store) =>store.user);

//     return (
//     // <div className="max-w-sm mx-auto mt-10 bg-white shadow-lg rounded-xl p-6 text-center">
//     //   <img
//     //     src="https://images.unsplash.com/photo-1505632958218-4f23394784a6?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     //     alt="Profile"
//     //     className="w-24 h-24 mx-auto rounded-full object-cover"
//     //   />
//       <div className="card bg-base-100 cover w-96 text-center shadow-sm mx-auto mt-10">
//   <figure>
//     <img
//       src={userdata.PhotoUrl}
//       alt="Shoes" />
//   </figure>
//       <h2 className="mt-4 text-2xl font-semibold text-white-800">{userdata.FirstName +" " + userdata.LastName} </h2>
//       <p className="text-sm text-white-500 mt-2">{"Skills : " +  userdata.Skills + " "}</p>
 
//       <p className="text-sm text-white-500 mt-2">{userdata.About}</p>
      
//       <div className="mt-4 text-gray-300 text-sm space-y-1">
//         <p>{userdata.Email}</p>
//         </div>

//       <div className="mt-4 flex justify-center space-x-4 text-xl">
//         <a href="#" className="hover:text-blue-600 transition">🌐</a>
//         <a href="#" className="hover:text-sky-500 transition">🐦</a>
//         <a href="#" className="hover:text-gray-700 transition">💼</a>
//       </div>
//     </div>
//   );
// }


const Profile = () => {
  const user = useSelector((store) => store.user);

  return user && (
    <>
    <EditProfile user={user} />
    </>
  );
}

export default Profile;


