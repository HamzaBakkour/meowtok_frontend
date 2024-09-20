import React from "react";
import { Route, Routes } from "react-router-dom";
import Login  from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import UserProfile from "./pages/UserProfile";
import ImageUpload from "./componenets/ImageUpload";
import Users from "./pages/Users";
import Videos from "./pages/Videos";
import PasswordReset from "./pages/PasswordReset";
import GoogleAuthLogin from "./pages/GoogleLogin";
import { GoogleOAuthProvider } from '@react-oauth/google';

function App() {
  return (
    <GoogleOAuthProvider clientId="94751009757-varde06irhscglsph9dphp1i8vf7s1lk.apps.googleusercontent.com">

      <Routes>
        <Route path="/login/" element={ <Login /> }/>
        <Route path="/glogin/" element={ <GoogleAuthLogin /> }/>

        <Route path="/register/" element={ <Register /> }/>
        <Route exact  path="/" element={ <Home /> }/>
        <Route exact  path="/:sortBy" element={ <Home /> }/>
        <Route exact  path="/tag/:tag" element={ <Home /> }/>
        <Route path="/upload/" element={ <Upload />  }/>
        <Route path="/user/:userId/" element={ <UserProfile />  }/>
        <Route path="/image/" element={ <ImageUpload />  }/>
        <Route path="/users/" element={ <Users />  }/>
        <Route path="/videos/:videoStream" element={ <Videos />  }/>
        <Route path="/passwordreset/:token" element={ <PasswordReset />  }/>
      </Routes>
      </GoogleOAuthProvider>

  );
}



export default App;



