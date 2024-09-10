import VideoCard from "../componenets/VideoCard";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";



function VideoArea(props){


    const { fetchAPI, numItemsInit, numItemsOnScroll, userVideoArea, sortbyState, tag } = props;

    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [index, setIndex] = useState(numItemsInit);

    const fetchData = useCallback(async () => {
    if (isLoading) return;      
    setIsLoading(true);
    axios
        .get( fetchAPI + `?limit=${numItemsOnScroll}&offset=${index}&page=1`)
        .then((res) => {
        setItems((prevItems) => [...prevItems, ...res.data.results]);
        })
        .catch((err) => console.log(err));
    setIndex((prevIndex) => prevIndex + numItemsOnScroll);

    setIsLoading(false);
    }, [index, isLoading]);

    useEffect(() => {
    const getData = async () => {
        setIsLoading(true);
        try {
        const response = await axios.get(
            fetchAPI + `?limit=${numItemsInit}&offset=0&page=1`
        );
        setItems(response.data.results);
        } catch (error) {
        console.log(error);
        }
        setIsLoading(false);
    };

    getData();
    }, []);



    useEffect(() => {
        let fetching = false;
        const handleScroll = async () => {
            const { scrollTop, clientHeight, scrollHeight } = document.documentElement;
            if (scrollTop + clientHeight >= scrollHeight - 100 && !fetching) {
                fetching = true;
                await fetchData();
                fetching = false;
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [fetchData]);

    if (userVideoArea){
        return(
            <div className="col-9
                            d-flex flex-row flex-wrap
                            justify-content-center align-items-start"
                            style={{marginTop: 60,
                                    paddingLeft: 80,
                                    }}>
                
                {items.map((item, index) => (
                <div><VideoCard
                        video_source={process.env.REACT_APP_S3_BUCKET_URL
                                                    + item.video_path_on_s3}
                        title={item.title}
                        tags = {item.tags}
                        loadingFromUserPage={true}
                        user_name = {item.uploaded_by['username']}
                        user_pic = {item.uploaded_by['profile_pic']}
                        user_id = {item.uploaded_by['id']}
                        num_likes = {item.likes}
                        num_views = {item.views}
                        items = {items}
                        index = {index}
                        sortbyState={"from_user_page"}
                        tag={tag}
                        />
                </div>
                ))}
            </div>
        )
    }
    else{
        return(
            <div className="col-12 col-sm-12 col-md-12
                            col-lg-9 col-xl-9 col-xxl-9
                            d-flex flex-row flex-wrap
                            justify-content-center align-items-start"
                            style={{marginTop: 111,
                                    paddingLeft: 53,
                                    }}>
                {items.map((item, index) => (
                <div><VideoCard
                        video_source={process.env.REACT_APP_S3_BUCKET_URL
                                                    + item.video_path_on_s3}
                        title={item.title}
                        tags = {item.tags}
                        loadingFromUserPage={false}
                        user_name = {item.uploaded_by['username']}
                        user_pic = {item.uploaded_by['profile_pic']}
                        user_id = {item.uploaded_by['id']}
                        num_likes = {item.likes}
                        num_views = {item.views}
                        items = {items}
                        index = {index}
                        sortbyState={sortbyState}
                        tag={tag}
                        />
                </div>
                ))}

            </div>
    )
    }

}

export default VideoArea;








// if (userVideoArea){
//     return(
//         <div className="col-9
//                         d-flex flex-row flex-wrap
//                         justify-content-center align-items-start"
//                         style={{marginTop: 60,
//                                 paddingLeft: 80,
//                                 }}>
            
//             {items.map((item, index) => (
//             <div><VideoCard
//                     video_source={process.env.REACT_APP_S3_BUCKET_URL
//                                                 + item.video_path_on_s3}
//                     title={item.title}
//                     tags = {item.tags}
//                     loadingFromUserPage={true}
//                     user_name = {item.uploaded_by['username']}
//                     user_pic = {item.uploaded_by['profile_pic']}
//                     user_id = {item.uploaded_by['id']}
//                     num_likes = {item.likes}
//                     num_views = {item.views}
//                     items = {items}
//                     index = {index}
//                     sortbyState={"from_user_page"}
//                     tag={tag}
//                     />
//             </div>
//             ))}
//         </div>
//     )
// }
// else{
//     return(
//         <div className="col-12 col-sm-12 col-md-12
//                         col-lg-9 col-xl-9 col-xxl-9
//                         d-flex flex-row flex-wrap
//                         justify-content-center align-items-start"
//                         style={{marginTop: 111,
//                                 paddingLeft: 53,
//                                 }}>
//             {items.map((item, index) => (
//             <div><VideoCard
//                     video_source={process.env.REACT_APP_S3_BUCKET_URL
//                                                 + item.video_path_on_s3}
//                     title={item.title}
//                     tags = {item.tags}
//                     loadingFromUserPage={false}
//                     user_name = {item.uploaded_by['username']}
//                     user_pic = {item.uploaded_by['profile_pic']}
//                     user_id = {item.uploaded_by['id']}
//                     num_likes = {item.likes}
//                     num_views = {item.views}
//                     items = {items}
//                     index = {index}
//                     sortbyState={sortbyState}
//                     tag={tag}
//                     />
//             </div>
//             ))}

//         </div>
// )
// }