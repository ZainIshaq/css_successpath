import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";
import ResetPasswordModal from "./ResetPassword";

const LoginPage = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSignup = () => {
    navigate('/Signup');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/Dashboard');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setIsModalOpen(true); // Open the reset password modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the modal
  };

  return (
    <div className="LoginBody">
      <div className="headingloggin">
        <h2 className="form-title">Welcome Back!</h2>
        <p className="platform-description">
          Welcome to <strong>CSS Success Path</strong>, your ultimate companion for CSS exam preparation.
          We provide expertly crafted study materials, practice exams, and guidance from seasoned mentors to ensure your success.
          Join us today and turn your dreams into achievements.
        </p>
      </div>
      <div className="LoginForm">
        <Form>
          <Form.Group controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" required />
          </Form.Group>

          <Form.Group controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" required />
          </Form.Group>

          <Form.Group controlId="formBasicCheckbox">
            <Form.Check type="checkbox" label="Remember me" />
          </Form.Group>

          <Button variant="primary" type="submit" className="btn btn-primary btn-lg" onClick={handleLogin}>
            Login
          </Button>
          <p>
            Forgot Password?{' '}
            <a href="#" onClick={handleForgotPassword}>
              Reset it here
            </a>
          </p>
          <p>
            Create Account?{' '}
            <a href="#" onClick={handleSignup}>
              Signup
            </a>
          </p>
        </Form>
      </div>
      {/* Include the ResetPasswordModal */}
      <ResetPasswordModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default LoginPage;
