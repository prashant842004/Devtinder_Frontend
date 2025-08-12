import axios from 'axios';
import { useEffect } from 'react';
import { BASE_Url } from '../Utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addfeed } from '../Utils/FeedSlice';
import UserCard from './UserCard';

const Feed = () => {

    const feed = useSelector((store) => store.feed);
    const dispatch = useDispatch();
    
        const getfeed  = async () =>
        {
            if(feed) return;
            try {
                
                const res = await axios.get(BASE_Url + "/user/feed",{
                    withCredentials : true,
                });
               dispatch(addfeed(res?.data));
            } catch (error) {
              // Handle Errors
            }
        }

        useEffect(() => {
            getfeed();
           
        },[])
if (!feed) return ;

if (feed.length <= 0)
    return <h1 className="flex justify-center my-10 text-black text-3xl">No new users founds!</h1>;

    return feed && (

        <div className='h-full  flex justify-center mt-10 mb-10 '>
                <UserCard user={feed[0]}/>    
        </div>
    );
}

export default Feed;
