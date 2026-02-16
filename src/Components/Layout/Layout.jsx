import React from 'react';
import styles from './Layout.module.css';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import {Offline} from 'react-detect-offline'


export default function Layout() {
  return (
    <>
      <div className="Layout-container">
        <Navbar />

        <div className="container page-content ">
          <Offline>
            {" "}
            <div className="loading">
              <h2 className="fw-bold">
                only shown when uou offline (surprise!)
              </h2>
            </div>{" "}
          </Offline>
          <Outlet></Outlet>
        </div>

        <Footer/>
      </div>
    </>
  );
}
