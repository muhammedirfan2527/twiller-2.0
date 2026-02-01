import React, { useState } from 'react'
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Heart, MessageCircle, MoreHorizontal, Repeat2, Share } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import axiosInstance from '@/lib/axioslnstance';

const TweetCard = ({ tweet }: any) => {
    const {user}=useAuth()
    const [tweetstate,setTweetstate]=useState(tweet)
    const likeTweet = async (tweetId: string) => {
  try {
    const res = await axiosInstance.post(`/like/${tweetId}`, {
      userId: user?._id,
    });
    setTweetstate(res.data);
  } catch (error) {
    console.log(error);
  }
};

    const retweetTweet = async (tweetId: string) => {
  try {
    const res = await axiosInstance.post(`/retweet/${tweetId}`, {
      userId: user?._id,
    });
    setTweetstate(res.data);
  } catch (error) {
    console.log(error);
  }
};


    const formatNumber = (num: number) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
        if (num >= 1000) return (num / 1000).toFixed(1) + "K";
        return num.toString();
    };
    const isLiked = tweetstate.likedBy?.includes(user?._id);
const isRetweet = tweetstate.retweetedBy?.includes(user?._id);

    return <Card className="bg-black border-gray-800 border-x-0 border-t-0 rounded-none hover:bg-gray-950/50">
        <CardContent className="p-4">
            <div className="flex space-x-3">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={tweetstate.author.avatar} alt={tweetstate.author.displayName} />
                    <AvatarFallback>
                        {tweetstate.author.displayName}
                    </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                        <span className="font-bold text-white">
                            {tweetstate.author.displayName}
                        </span>

                        {tweetstate.author.verified && (
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="18" height="18" viewBox="0 0 48 48">
                                    <polygon fill="#42a5f5" points="29.62,3 33.053,8.308 39.367,8.624 39.686,14.937 44.997,18.367 42.116,23.995 45,29.62 39.692,33.053 39.376,39.367 33.063,39.686 29.633,44.997 24.005,42.116 18.38,45 14.947,39.692 8.633,39.376 8.314,33.063 3.003,29.633 5.884,24.005 3,18.38 8.308,14.947 8.624,8.633 14.937,8.314 18.367,3.003 23.995,5.884"></polygon><polygon fill="#fff" points="21.396,31.255 14.899,24.76 17.021,22.639 21.428,27.046 30.996,17.772 33.084,19.926"></polygon>
                                </svg>
                            </div>
                        )}

                        <span className="text-gray-500">@{tweetstate.author.username}</span>
                        <span className="text-gray-500">·</span>
                        <span className="text-gray-500">
                            {tweetstate.timestamp && new Date(tweetstate.timestamp).toLocaleDateString("en-us", { month: "long", year: "numeric" })}
                        </span>
                        <div className="ml-auto">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="p-1 rounded-full hover:bg-gray-900"
                            >
                                <MoreHorizontal className="h-5 w-5 text-gray-500" />
                            </Button>
                        </div>
                    </div>

                    <div className="text-white mb-3 leading-relaxed">
                        {tweetstate.content}
                    </div>

                    {tweetstate.image && (
                        <div className="mb-3 rounded-2xl overflow-hidden">
                            <img
                                src={tweetstate.image}
                                alt="Tweet image"
                                className="w-full h-auto max-h-96 object-cover"
                            />
                        </div>
                    )}
                    <div className="flex items-center justify-between max-w-md">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="flex items-center space-x-2 p-2 rounded-full hover:bg-blue-900/20 text-gray-500 hover:text-blue-400 group"
                        >
                            <MessageCircle className="h-5 w-5 group-hover:text-blue-400" />
                            <span className="text-sm">{formatNumber(tweetstate.comments)}</span>
                        </Button>

                        <Button
                            variant="ghost"
                            size="sm"
                            className={`flex items-center space-x-2 p-2 rounded-full hover:bg-green-900/20 group ${isRetweet
                                ? "text-green-400"
                                : "text-gray-500 hover:text-green-400"
                                }`}
                            onClick={(e) => {
                                e.stopPropagation();
                                retweetTweet(tweetstate._id);
                            }}
                        >
                            <Repeat2
                                className={`h-5 w-5 ${tweet.retweeted
                                    ? "text-green-400"
                                    : "group-hover:text-green-400"
                                    }`}
                            />
                            <span className="text-sm">{formatNumber(tweetstate.retweets)}</span>
                        </Button>

                        <Button
                            variant="ghost"
                            size="sm"
                            className={`flex items-center space-x-2 p-2 rounded-full hover:bg-red-900/20 group ${isLiked
                                ? "text-red-500"
                                : "text-gray-500 hover:text-red-400"
                                }`}
                            onClick={(e) => {
                                e.stopPropagation();
                                likeTweet(tweetstate._id);
                            }}
                        >
                            <Heart
                                className={`h-5 w-5 ${tweetstate.liked
                                    ? "text-red-500 fill-current"
                                    : "group-hover:text-red-400"
                                    }`}
                            />
                            <span className="text-sm">{formatNumber(tweetstate.likes)}</span>
                        </Button>

                        <Button
                            variant="ghost"
                            size="sm"
                            className="flex items-center space-x-2 p-2 rounded-full hover:bg-blue-900/20 text-gray-500 hover:text-blue-400 group"
                        >
                            <Share className="h-5 w-5 group-hover:text-blue-400" />
                        </Button>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card >
}

export default TweetCard
