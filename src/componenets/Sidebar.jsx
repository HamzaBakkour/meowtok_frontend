import {useSelector, useDispatch} from 'react-redux'
import { setSrotbyNewest, setSrotbyLikes, setSrotbyViews, setSrotbytag} from '../actions';
import React, { useState, useEffect } from "react";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';






function Sidebar(){


    const dispatch = useDispatch();
    const sortbyState = useSelector(state => state.sortby)
    const navigate = useNavigate();


    const [tags, setTags] = useState([]);
    const [isLoading, setIsLoading] = useState(false);


    const handleNavigateToUsers = () => {
        window.location = `/users/`
    };

    const handleNavigateToExplore = () => {
        window.location.href = "/videos/explore/"
        // navigate("/videos/explore/")
    };





    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
            const response = await axios.get(process.env.REACT_APP_BASE_URL + "/video/trending_tgs24");
            setTags(response.data.results);
            } catch (error) {
            console.log(error);
            }
            setIsLoading(false);
        };
        getData();
        }, []);


    const randomInt = (max) => {
        return Math.floor(Math.random() * max) + 4
    }



    return(
            <div
            id="sidebar"
            className="col-3 d-none d-sm-none d-md-none d-lg-flex d-xl-flex d-xxl-flex flex-column"
            style={{
            borderLeft: "2px none rgb(255,255,255)",
            marginTop: 68,
            height: "100%",
            paddingRight: 15,
            marginRight: 0}}>




            <div className="row"
            style={{
            marginRight: 0,
            marginLeft: 0,
            marginTop: 10,
            width: "100%"}}>

                <small
                className="d-flex justify-content-center align-items-center"
                id="sortby"
                style={{
                    fontFamily: '"Hachi Maru Pop", serif',
                    fontWeight: "bold",
                    fontSize: 14,
                }}
                >
                Sort by&nbsp;
                </small>


                {(sortbyState?.sortby === "tag") ?

                    <div className="col d-flex flex-row justify-content-center align-items-start flex-wrap"
                    style={{height: "100%"}}>
                        <small
                        id="small-tag"
                        className="text-break"
                        style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        fontSize: 20,
                        background: "#1c80e4",
                        borderWidth: 3,
                        borderStyle: "solid",
                        paddingRight: 18,
                        paddingLeft: 18,
                        paddingTop: 5,
                        paddingBottom: 5,

                        marginTop: 7}}
                        >
                            {sortbyState?.tag}
                        </small>
                    </div>






                    : 
                    <div
                    className="col d-flex flex-row justify-content-center"
                    style={{ paddingRight: 0, paddingLeft: 0, height: 25 }}>
                        <button
                        id="sort-by-tag"
                        className="text-break d-flex flex-column justify-content-end align-items-center"
                        style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        borderWidth: 2,
                        borderStyle: "solid",
                        marginRight: 0,
                        background: (sortbyState === "newest") ? "#1c80e4" : "white"}}
                        onClick={()=> dispatch(setSrotbyNewest())}>
                            newest
                        </button>
                        <button
                        id="sort-by-tag"
                        className="text-break d-flex flex-column justify-content-end align-items-center"
                        style={{
                            fontFamily: '"Hachi Maru Pop", serif',
                            fontWeight: "bold",
                            borderWidth: 2,
                            borderStyle: "solid",
                            marginRight: 0,
                            background: (sortbyState === "likes") ? "#1c80e4" : "white"
                        }}
                        onClick={()=> dispatch(setSrotbyLikes())}
                        >
                        likes
                        </button>
                        <button
                        id="sort-by-tag"
                        className="text-break d-flex flex-column justify-content-end align-items-center"
                        style={{
                            fontFamily: '"Hachi Maru Pop", serif',
                            fontWeight: "bold",
                            borderWidth: 2,
                            borderStyle: "solid",
                            marginRight: 0,
                            background: (sortbyState === "views") ? "#1c80e4" : "white"

                        }}
                        onClick={()=> dispatch(setSrotbyViews())}
                        >
                        views
                        </button>
                    </div>
            }
            </div>
            <div className="row" style={{ marginTop: 35 }}>
                <div
                className="col d-flex flex-column align-items-strerch "
                id="explore-users-column"
                >
                <button
                    id="explore-btn"
                    className="btn btn-primary btn-lg border-0 rounded-0 border-2 border-dark"
                    type="button"
                    style={{
                    fontFamily: '"Hachi Maru Pop", serif',
                    color: "rgb(0,0,0)",
                    fontWeight: "bold",
                    borderStyle: "none",
                    }}
                    onClick={handleNavigateToExplore}
                >
                    Explore
                </button>
                <button
                    id="users-btn"
                    className="btn btn-primary btn-lg border-0 rounded-0 border-2 border-dark"
                    type="button"
                    style={{
                    marginTop: 30,
                    fontFamily: '"Hachi Maru Pop", serif',
                    color: "rgb(0,0,0)",
                    fontWeight: "bold",
                    borderStyle: "none",
                    }}
                    onClick={handleNavigateToUsers}
                >
                    Users
                </button>
                </div>
            </div>
            
            <div className="row" style={{ marginTop: 31, height: "60%", overflow: "hidden", paddingLeft: 10 }}>
                <div
                className="col d-flex flex-column justify-content-start align-items-stretch"
                style={{ height: "100%" }}>
                    <small
                    className="text-center"
                    style={{
                    fontFamily: '"Hachi Maru Pop", serif',
                    fontWeight: "bold",
                    fontSize: 22}}>
                        Trending tags
                    </small>
                    <div className="row" style={{ marginTop: 10, height: "100%" }}>
                        <div className="col d-flex flex-row justify-content-start align-items-start flex-wrap"
                        style={{height: "100%"}}>

                            {tags.map((tag) => (
                                <small
                                id="small-tag"
                                className="text-break"
                                style={{
                                fontFamily: '"Hachi Maru Pop", serif',
                                fontWeight: "bold",
                                borderWidth: 2,
                                borderStyle: "solid",
                                paddingRight: 8,
                                paddingLeft: 8,
                                marginRight: randomInt(15),
                                marginTop: randomInt(12),
                                cursor: "pointer"}}
                                onClick={()=> dispatch(setSrotbytag(tag.name))}
                                >
                                    {tag.name}
                                </small>
                            ))}

                        </div>
                    </div>
                </div>
            </div>
            <div className="row" style={{ height: "100%" }}>
                <div
                className="col d-flex flex-column justify-content-end"
                style={{ height: "auto", paddingRight: 79, paddingLeft: 80 }}>
                    <button
                    id="tou-btn"
                    className="btn btn-primary btn-sm border rounded-0"
                    type="button"
                    style={{
                    marginBottom: 98,
                    fontFamily: '"Hachi Maru Pop", serif',
                    color: "rgb(0,0,0)",
                    fontWeight: "bold"
                    }}>
                        Terms of use
                    </button>
                </div>
            </div>
        </div>
    )
}



export default Sidebar;