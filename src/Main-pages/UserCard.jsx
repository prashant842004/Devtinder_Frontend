import axios from 'axios';
import { BASE_Url } from '../Utils/constants';
import {removeUserFromFeed} from "../Utils/FeedSlice";
import { useDispatch } from 'react-redux';

const UserCard = ({user}) => {
   const { _id, FirstName,LastName, Gender , Age , About , PhotoUrl} = user;
   const dispatch = useDispatch();

   const handleSendRequest = async (status, userId) =>
   {
    try {
      const res = await axios.post( BASE_Url + "/request/send/" + status + "/" + userId ,
        {},
        {withCredentials : true}
      );
      
      dispatch(removeUserFromFeed(userId));

    } catch (err) {
      //console.log(err);
    }
   }
    return (
        <div className='mb-10'>
            <div className="card bg-base-300 w-70 shadow-xl ">
  <figure>
    <img className='w-full h-70'
      src={PhotoUrl}
      alt="Photo" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{FirstName + " " + LastName}</h2>
   { Age && Gender &&  <p>{Age + " , " + Gender}</p>}
    <p>{About}</p>
    <div className="card-actions justify-center my-4">
      <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored",_id)}>Ignore</button>
      <button className="btn btn-secondary" onClick={() => handleSendRequest("interested",_id)}>Interested</button>
    </div>
  </div>
</div>

        </div>
    );
}

export default UserCard;