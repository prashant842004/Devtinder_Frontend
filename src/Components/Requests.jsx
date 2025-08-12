import axios from 'axios';
import {BASE_Url} from '../Utils/constants';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {addRequests, removerequest} from "../Utils/RequestSlice";


const Requests = () => {

    const requests = useSelector(store => store.requests);
    const dispatch = useDispatch();

const ReviewRequest = async (status,_id) =>
{
  try {
    const res = axios.post(BASE_Url + '/request/review/' + status + "/" + _id,
      {},
      {
        withCredentials :true,
      }
    )
    dispatch(removerequest(_id));
    
  } catch (error) {
    
  }
}


    const FetchRequest = async () =>
    {
        try {
             const res = await axios.get(BASE_Url + "/user/requests/Received", {
        withCredentials: true,
      });

        dispatch(addRequests(res.data.data));

        } catch (error) {
            //
        }
        
    }
 useEffect(() => {
    FetchRequest();
  }, []);
   


   if (!requests) return;

  if (requests.length === 0) return <h1 className='flex justify-center my-10 text-black text-2xl'> No request found</h1>;

  return (
    <div className="text-center my-10">
      <h1 className="text-bolder text-black text-3xl">Requests</h1>

      {requests.map((request) => {
        const { _id, FirstName, LastName, PhotoUrl, Age, Gender, About } =
          request.fromUserId;

        return (
          <div
            key={_id}
            className="flex m-5 p-4 justify-between items-center rounded-lg bg-base-300 w-[45%] mx-auto"
          >
            <div>
              <img
                alt="photo"
                className="w-20 h-20 rounded-full object-cover"
                src={PhotoUrl}
              />
            </div>
            <div className="text-left mx-4 ">
              <h2 className="font-bold text-xl">
                {FirstName + " " + LastName}
              </h2>
              {Age && Gender && <p>{Age + ", " + Gender}</p>}
              <p>{About}</p>
            </div>
          <div className=''>
              <button className="btn btn-primary mx-2"
                onClick={() => ReviewRequest("accepted" , request._id)}
              >
                ACCEPT</button>
              <button className="btn btn-error mx-2"
               onClick={() => ReviewRequest("rejected" , request._id)}
               >
                REJECT</button>
          </div>
          </div>
        );
      })}
    </div>
  );
}

export default Requests;
