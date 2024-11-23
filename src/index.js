import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from "react-redux"
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/styles.css"
import AllReducer from './reducers';
import { createStore } from 'redux';
import Favicon from "react-favicon";

const store = createStore(AllReducer)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <Provider store={store}>
        <Favicon url="https://s3.eu-north-1.amazonaws.com/storage.meowtok.com/caticon.png" />
        <App />
      </Provider>
    </BrowserRouter>
);

  {/* </React.StrictMode> */}
  // <React.StrictMode>
