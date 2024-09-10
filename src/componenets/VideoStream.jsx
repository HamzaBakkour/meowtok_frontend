import {  useState, useEffect  } from "react";
import axios from "axios";
import VideoStreamVideo from "./VideoStreamVideo";





function VideoStream(props){

    const { fetchAPI,
            numItemsInit,
            startIndex,
            loadedItems,
        } = props;

    const [items, setItems] = useState([...loadedItems]);
    const [index, setIndex] = useState(startIndex);
    const [numIterate, setNumIterate] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchingMore, setFetchingMore] = useState(false);
    const [ dataLimitReached, setDataLimitReached ] = useState(false)

    console.log("fetchAPI: ", fetchAPI)
    console.log("loadedItems: ", loadedItems)

    useEffect(() => {
    if(items.length > 0){
        setIsLoading(false);
        return
    } 
    const getData = async () => {
        setIsLoading(true);
        axios.get(
            fetchAPI + `?limit=${numItemsInit}&offset=${startIndex}&page=1`)
            .then((response) => {
                console.log("response1: ", response)
                setItems(response.data.results);
                setIsLoading(false);
                })
    };
    getData();
    }, []);

    const fetchMoreVideos = async () => {
        if (loadedItems.length !== 0){
            if (loadedItems.length < 10){
                setDataLimitReached(true)
                return
            }
        }

        setFetchingMore(true);
        const numItemsOnScroll = 10;
        try {
        const response = await axios.get(fetchAPI + `?limit=${numItemsOnScroll}&offset=${index}&page=1`);
        if (items.length === response.data.count ){
            console.log("XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX LIMIT REACHED")
            setDataLimitReached(true)
        }
        setItems([...items, ...response.data.results]);
        } catch (error) {
        console.log(error);
        }
        setFetchingMore(false);
    };

    const hanldeOnWheel = (e) => {
        console.log("touch event ", e)
        if(fetchingMore){return}

            if(e.deltaY < 0 ){
                if (index >= items.length - 1){return}
                setIndex((prevIndex) => prevIndex + 1)
                setNumIterate((preIterate) => preIterate + 1)
            }
            else if(e.deltaY > 0 && index > 0){
                setIndex((prevIndex) => prevIndex - 1)
                setNumIterate((preIterate) => preIterate + 1)
            }
            if (numIterate >= 2){
                setNumIterate(0)
            }
        
    }

    if(isLoading){return}

    if (((index + 4) > items.length) && !fetchingMore && !dataLimitReached){fetchMoreVideos();}
    console.log(index, items.length)

    return(
            <div
                id="videos-stream-container"
                className="container-fluid d-flex flex-column justify-content-center align-items-center"
                style={{ height: "100vh",
                overflow: "hidden",
                background: "black",
                overscrollBehavior: "none",
                touchAction: "pan-down"
            }}>
            {(numIterate === 0 ) && <VideoStreamVideo video_srource=
            {process.env.REACT_APP_S3_BUCKET_URL + items[index]?.video_path_on_s3}
            username = {items[index]?.uploaded_by['username']}
            user_pic = {items[index]?.uploaded_by['profile_pic']}
            video_id = {items[index]?.id}
            num_views = {items[index]?.views}
            user_public_id = {items[index]?.uploaded_by['id']}
            tags = {items[index]?.tags}
            onMouseWheel={hanldeOnWheel}
            />}
            {(numIterate === 1 ) && <VideoStreamVideo video_srource=
            {process.env.REACT_APP_S3_BUCKET_URL + items[index]?.video_path_on_s3}
            username = {items[index]?.uploaded_by['username']}
            user_pic = {items[index]?.uploaded_by['profile_pic']}
            video_id = {items[index]?.id}
            num_views = {items[index]?.views}
            user_public_id = {items[index]?.uploaded_by['id']}
            tags = {items[index]?.tags}
            onMouseWheel={hanldeOnWheel}
            />}
            {(numIterate === 2 )  && <VideoStreamVideo video_srource=
            {process.env.REACT_APP_S3_BUCKET_URL + items[index]?.video_path_on_s3}
            username = {items[index]?.uploaded_by['username']}
            user_pic = {items[index]?.uploaded_by['profile_pic']}
            video_id = {items[index]?.id}
            num_views = {items[index]?.views}
            user_public_id = {items[index]?.uploaded_by['id']}
            tags = {items[index]?.tags}
            onMouseWheel={hanldeOnWheel}
            />}
            </div>
    )
};

export default VideoStream;