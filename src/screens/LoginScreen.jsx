import { useEffect, useState } from "react"
import { Form, Button, Row, Col } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom";
import FormContainer from "../components/FormContainer";
import{useDispatch, useSelector} from 'react-redux';
import{useLoginMutation} from '../slices/usersApiSlice.js';
import { setCredentials } from "../slices/authSlice.js";
import Loader from "../components/Loader.jsx";

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [login, { isLoading }] = useLoginMutation();
    
    const { userInfo } = useSelector((state) => state.auth);
    
    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [navigate, userInfo]);


    const submitHandler = async (e) => {
        e.preventDefault(); 
        try {
            const res = await login({email,password}).unwrap();
            dispatch(setCredentials({...res}));
            navigate('/');
        } catch (error) {
            console.error('Failed to login:', error.message || error.error);
        }
        
    }

  return (
      <FormContainer>
          <h1>Sign In</h1>
          <Form onSubmit={submitHandler}>
              <Form.Group controlId="email" className="my-2">     
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)}></Form.Control>
              </Form.Group>
              <Form.Group controlId="password" className="my-2">
                  <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}></Form.Control>
              </Form.Group>
              {isLoading && <Loader />}
              <Button type="submit" variant="primary">Sign In</Button>
          </Form>
          <Row className="py-3">
              <Col>
                  New Customer? <Link to="/register">Register</Link>
              </Col>
          </Row>
      </FormContainer>
  )
}

export default LoginScreen  