import React from "react";
import "./Footer.module.css";

export default function Footer() {
  const handleOsamaClick = () => {
    window.open("https://www.linkedin.com/in/osama-ghnam-b37829256?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app", "_blank");
  };
  const handleKareemClick = () => {
    window.open("https://www.linkedin.com/in/koks7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", "_blank");
  };
  const handleIbrahimClick = () => {
    window.open("https://www.linkedin.com/in/ibrahim-mohamed123?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", "_blank");
  };
  const handleLoaiClick = () => {
    window.open("https://www.linkedin.com/in/loaimohameddd", "_blank");
  };
  const handleYomnaClick = () => {
    window.open("https://www.linkedin.com/in/yomna-ayman-74b279283", "_blank");
  };
  const handleAmrClick = () => {
    window.open("https://www.linkedin.com/in/amrkhaled7/", "_blank");
  };

   return (
    <footer className="footer text-center">
      <div className="container ">
        <div className="row mt-5 justify-content-center ">
          <div className="col-lg-3 col-md-6 py-4">
            <h3 className="text-white ms-0">Contact Info</h3>
            <p className="text-white-50" onClick={handleOsamaClick}>Osama Nabil</p>
            <p className="text-white-50" onClick={ handleLoaiClick}>Loai Mohamed</p>
            <p className="text-white-50" onClick={handleYomnaClick}>Youmna Aymen</p>
          </div>
          
          <div className="col-lg-3 col-md-6 py-4 d-flex flex-column justify-content-between">
            <h3 className="text-white">Contact Info</h3>
            <p className="text-white-50" onClick={handleOsamaClick}>Ziad Mohamed</p>
            <p className=" text-white-50" onClick={handleAmrClick}>Amr Khaled</p>
            <p className="text-white-50" onClick={handleKareemClick}>Kareem Alaa</p>
            <p className=" text-white-50" onClick={handleIbrahimClick}>Ibrahim Mohamed</p>
          </div>
          
          <div className="col-lg-3 col-md-6 py-4 d-flex flex-column justify-content-between">
            <h3 className="text-white">Popular Tags</h3>
            <a className="btn text-white-50 p-0" href="#">HTML5</a>
            <a className="btn text-white-50 p-0" href="#">CSS3</a>
            <a className="btn text-white-50 p-0" href="#">Js</a>
            <a className="btn text-white-50 p-0" href="#">React Js</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

