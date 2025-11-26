import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import '../screens/RegistrationPage.css';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";

const RegistrationForm = () => {
    const [showAlert, setShowAlert] = useState(false);
    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/');
    };

    const handleLogin = () => {
        navigate('/LoginPage'); // Adjust this path to your login route
    };

    const handleSignup = (e) => {
        e.preventDefault(); // Prevent form submission
        setShowAlert(true); // Show success alert
        setTimeout(() => setShowAlert(false), 3000); // Hide alert after 3 seconds
    };

    return (
        <div className="container1">
            <div className="heading-section text-center">
                <h2 className="site-title">CSS Success Path</h2>
                <p className="site-tagline">
                    Your ultimate companion for CSS exam preparation. Join us and turn your dreams into achievements!
                </p>
            </div>
            <div className="Rform">
                {showAlert && (
                    <div className="alert alert-success" role="alert">
                        Signup successfully!
                    </div>
                )}
                <Form onSubmit={handleSignup}>
                <Form.Group className="mb-3" controlId="formGroupFirstname">
                        <Form.Control type="text" placeholder="Enter First Name" required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupLastname">
                        <Form.Control type="text" placeholder="Enter Last Name" required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupEmail">
                        <Form.Control type="email" placeholder="Enter email" required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupPassword">
                        <Form.Control type="password" placeholder="Password" required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupConfirmPassword">
                        <Form.Control type="password" placeholder="Confirm Password" required />
                    </Form.Group>
                    <div className="d-flex justify-content-between align-items-center">
                        <Button variant="outline-primary" size="sm" type="submit">Sign-UP</Button>
                        <Button variant="secondary" size="sm" active onClick={handleBack}>Back</Button>
                    </div>
                    <div className="mt-3 text-center">
                        <p>
                            Already have an account?{' '}
                            <Button variant="link" size="sm" onClick={handleLogin}
                            >
                                Login
                            </Button>
                        </p>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default RegistrationForm;
