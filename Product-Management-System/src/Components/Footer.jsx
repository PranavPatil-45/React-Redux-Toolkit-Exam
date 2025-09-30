import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1">&copy; 2023 Product Management System</p>
        <p className="mb-1">All rights reserved.</p>
        <p className="mb-0">
          Follow us on{" "}
          <a href="#" className="text-white text-decoration-underline">
            social media
          </a>
          !
        </p>
      </div>
    </footer>
  );
};

export default Footer;
