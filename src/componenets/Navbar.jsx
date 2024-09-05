import { Link } from "react-router-dom";
import { Navbar} from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import { getUser } from "../hooks/user.actions";
import { toggleOffcanvasOn  } from '../actions';
import { toggleSearchBarOn, toggleSearchBarOff, setSearchValue} from '../actions';
import React, { useState, useEffect } from "react";
import {useDispatch, useSelector} from 'react-redux'


function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);
    useEffect(
        () => {
        const mediaQuery = window.matchMedia(query);
        setMatches(mediaQuery.matches);
        const handler = (event) => setMatches(event.matches);
        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler);
        },
      [] // Empty array ensures effect is only run on mount and unmount
    );
    return matches;
}





function Navbarx(props){

    const { withSearchBar } = props;

    const dispatch = useDispatch();
    const searchBarState = useSelector(state => state.search)

    const [searchFieldValue, setSearchFieldValue] = useState("")



    const user = getUser();

    const handleOnSearchIconClick = () => {
        if (searchBarState.bar){
            dispatch(toggleSearchBarOff())
        }
        else{
            dispatch(toggleSearchBarOn())
        }
    };


    const handleNavigateToProfile = () => {
        window.location.href = `/user/${user.id}/`
    };

    const handleNavigateHome = () => {
        window.location.href = `/home/`
    };


    const handleSearchBtnClicked = (event) =>{
        event.preventDefault();
        dispatch(setSearchValue(searchFieldValue))
    }

    const handleClearSearchBar = () =>{
        dispatch(setSearchValue(""))
        setSearchFieldValue("")
    }


    const screenWidthTrashpoint = useMediaQuery('(min-width: 576px)');
    


    return(
            <nav
            className="navbar fixed-top bg-dark navbar-dark"
            style={{ color: "rgb(33, 37, 41)"}}>
                <div className="container-fluid">
                    <Navbar.Brand
                    className="navbar-brand"
                    id="navbar-brand"
                    onClick={handleNavigateHome}
                    style={{
                    fontFamily: '"Hachi Maru Pop", serif', cursor: "pointer"}}>
                        MeowTok
                    </Navbar.Brand>


                    
                    {((searchBarState.bar || screenWidthTrashpoint) && withSearchBar) ? 
                    <div className=" flex-row justify-content-center align-items-center"
                    id="search-bar">
                        

                        {searchFieldValue && 
                            <svg
                            className="bi bi-x"
                            xmlns="http://www.w3.org/2000/svg"
                            width="1em"
                            height="1em"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            style={{ fontSize: 31, color: "rgb(255,255,255)", background: "#2c2c2c", cursor: "pointer" }}
                            onClick={handleClearSearchBar}
                            >
                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                            </svg>
                        }


                        <input 
                        className="border rounded-0"
                        type="text"
                        style={{ height: 31 }}
                        onChange={(e)=>(setSearchFieldValue(e.target.value))}
                        value={searchFieldValue}
                        />
                        
                        <button
                        className="btn btn-primary btn-sm border rounded-0"
                        type="button"
                        style={{ fontFamily: '"Hachi Maru Pop", serif' }}
                        onClick={handleSearchBtnClicked}>
                            search
                        </button>
                    </div>
                    :
                    <></>
                    }


                    { withSearchBar &&
                    <svg
                    className="bi bi-search border rounded"
                    id="search-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    style={{
                    fontSize: 32,
                    background: "#ffffff",
                    paddingRight: 5,
                    paddingLeft: 5,
                    height: 34,
                    width: 37}}
                    onClick={handleOnSearchIconClick}
                    >
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                    </svg>}


                        {
                        user?.id ?
                        <img
                        className="rounded-circle d-none d-sm-none d-md-none d-lg-inline d-xl-inline d-xxl-inline"
                        style={{ width: 41, height: 40, margin: 0, marginRight: "9%", cursor: "pointer" }}
                        src={user.profile_pic?.substring(0 , user.profile_pic.lastIndexOf("?"))}
                        alt={user.username}
                        onClick={handleNavigateToProfile}/>
                        :
                        <Button
                        className="btn btn-primary btn-lg border-0 rounded-0 d-none d-sm-none d-md-none d-lg-inline d-xl-inline d-xxl-inline"
                        id="login-btn"
                        type="button"
                        as={Link}
                        to={`/login/`}
                        style={{
                        marginLeft: 0,
                        marginRight: "10%",
                        paddingRight: 0,
                        paddingLeft: 0,
                        fontFamily: '"Hachi Maru Pop", serif',
                        borderStyle: "none"}}>
                            Login
                        </Button>  
                        }











                    <button className="navbar-toggler d-lg-none d-xl-none d-xxl-none collapsed"
                    onClick={() => dispatch(toggleOffcanvasOn())}>
                        <span className="visually-hidden">Toggle navigation</span>
                        <span className="navbar-toggler-icon" />
                    </button>
                </div>
            </nav>
        )
    }



export default Navbarx;
