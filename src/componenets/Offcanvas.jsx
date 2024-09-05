import Offcanvas from 'react-bootstrap/Offcanvas';
import { useEffect, useState } from "react";
import {useSelector, useDispatch} from 'react-redux'
import { toggleOffcanvasOff  } from '../actions';






function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);
    const dispatch = useDispatch();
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
    if (!matches){
        dispatch(toggleOffcanvasOff())
    }
    return matches;
}




function Offcanvasx(){
    // console.log("Offcanvasx")

    const dispatch = useDispatch();
    const toggleState = useSelector(state => state.offcanvasToggle)
    

    const closeOffcanvasOnBP = useMediaQuery('(max-width: 991px)');




    return(

        <Offcanvas
        id="offcanvas-1"
        className="d-flex d-lg-none d-xl-none d-xxl-none"
        tabIndex={-1}
        placement='end'
        data-bs-scroll="true"
        style={{ width: 200, marginRight: 0 }}
        show={(toggleState && closeOffcanvasOnBP)}

        >
        <div
            className="offcanvas-header"
            style={{ paddingRight: 0, paddingLeft: 0, marginRight: 0 }}
        >
            <button
            className="btn-close"
            type="button"
            onClick={() => dispatch(toggleOffcanvasOff())}
            style={{ marginRight: 155 }}
            />
        </div>
        <div
            className="offcanvas-body d-flex flex-column justify-content-start align-items-center"
            style={{
            padding: 19,
            paddingRight: 0,
            paddingLeft: 0,
            paddingBottom: 5,
            overflow: "hidden",
            marginRight: 0
            }}
        >
            <div className="row">
            <div
                className="col-12 d-flex flex-column justify-content-center align-items-center"
                style={{ marginBottom: 0, paddingRight: 0, paddingLeft: 0 }}
            >
                <button
                className="btn btn-primary border rounded-0"
                type="button"
                style={{ fontFamily: '"Hachi Maru Pop", serif', width: 116 }}
                >
                Login
                </button>
            </div>
            </div>
            <div
            className="row d-flex justify-content-center align-items-center"
            style={{ marginTop: 16, width: "100%" }}
            >
            <div
                className="col d-flex flex-column justify-content-center align-items-center justify-content-sm-center align-items-sm-center"
                style={{
                paddingLeft: 0,
                width: "100%",
                paddingRight: 0,
                marginRight: 0
                }}
            >
                <button
                className="btn btn-primary border rounded-0"
                type="button"
                style={{
                    width: 116,
                    marginTop: 34,
                    fontFamily: '"Hachi Maru Pop", serif'
                }}
                >
                Explore
                </button>
                <button
                className="btn btn-primary border rounded-0"
                type="button"
                style={{
                    width: 116,
                    marginTop: 9,
                    fontFamily: '"Hachi Maru Pop", serif'
                }}
                >
                Users
                </button>
            </div>
            </div>
            <div
            className="row"
            style={{ marginTop: 40, marginLeft: 0, marginRight: 0, paddingRight: 0 }}
            >
            <div className="col" style={{ marginRight: 0 }}>
                <div className="row" style={{ marginTop: 20 }}>
                <div
                    className="col text-center d-sm-flex justify-content-sm-center align-items-sm-center"
                    style={{ marginRight: 1 }}
                >
                    <small
                    style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold"
                    }}
                    >
                    Trending tags
                    </small>
                </div>
                </div>
                <div
                className="row"
                style={{ marginLeft: 0, marginRight: 0, width: "100%" }}
                >
                <div
                    className="col-12 d-flex flex-row flex-wrap"
                    style={{
                    marginTop: 11,
                    paddingRight: 0,
                    paddingLeft: 0,
                    width: "100%",
                    marginRight: 0
                    }}
                >
                    <small
                    className="text-break"
                    style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        borderWidth: 2,
                        borderStyle: "solid",
                        paddingRight: 8,
                        paddingLeft: 8,
                        marginRight: 12
                    }}
                    >
                    nice gfhfghfgh
                    </small>
                    <small
                    className="text-break"
                    style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        borderWidth: 2,
                        borderStyle: "solid",
                        paddingRight: 8,
                        paddingLeft: 8,
                        marginRight: 12
                    }}
                    >
                    nice cat
                    </small>
                    <small
                    className="text-break"
                    style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        borderWidth: 2,
                        borderStyle: "solid",
                        paddingRight: 8,
                        paddingLeft: 8,
                        marginRight: 12
                    }}
                    >
                    nice
                    </small>
                    <small
                    className="text-break"
                    style={{
                        fontFamily: '"Hachi Maru Pop", serif',
                        fontWeight: "bold",
                        borderWidth: 2,
                        borderStyle: "solid",
                        paddingRight: 8,
                        paddingLeft: 8,
                        marginRight: 12
                    }}
                    >
                    nice cat
                    </small>
                </div>
                </div>
            </div>
            </div>
            <div
            className="row"
            style={{ height: "100%", marginRight: 0, marginLeft: 0 }}
            >
            <div
                className="col d-flex flex-column justify-content-end"
                style={{ marginRight: 0 }}
            >
                <button
                className="btn btn-primary text-center border rounded-0"
                type="button"
                style={{ fontFamily: '"Hachi Maru Pop", serif', fontSize: 14 }}
                >
                Terms of use
                </button>
            </div>
            </div>
        </div>
        </Offcanvas>
    )
}





export default Offcanvasx;
