import { configureStore } from '@reduxjs/toolkit'
import  userReducer  from './UserSlice'
import feedReducer  from "./FeedSlice";
import connectionReducer from './ConnectionsSlice';
import RequestReducer from './RequestSlice';

export default configureStore({
  reducer: {
      user : userReducer,
      feed : feedReducer,
      connection :  connectionReducer,
      requests : RequestReducer,
  },
})