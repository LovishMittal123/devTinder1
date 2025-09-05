import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "./utils/constants";
import { addFeed } from "./utils/feedSlice";
import axios from "axios";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed); 
  const dispatch = useDispatch();

  const getFeed = async () => {
    if (feed && feed.length > 0) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
      console.log("API Feed Response:", res.data);
      dispatch(addFeed(res.data.data || []));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (!feed) return null;
  if (feed.length <= 0) {
    return <h1 className="my-10 text-center">No users found</h1>;
  }

  return (
    <>
      {feed.length > 0 && <UserCard user={feed[0]} />}
    </>
  );
};

export default Feed;
