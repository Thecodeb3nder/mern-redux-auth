import { Navbar, Nav, Container,NavDropdown, NavLink,Badge } from 'react-bootstrap';
import { FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
import{useSelector, useDispatch} from 'react-redux';
import { LinkContainer } from 'react-router-bootstrap';
import { useLogoutMutation } from '../slices/usersApiSlice.js';
import { logout } from '../slices/authSlice.js';
import {useNavigate} from 'react-router-dom';
//import{Link} from 'react-router-dom';


const Header = () => {
    const {userInfo} = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [logoutApiCall] = useLogoutMutation();

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logout());
            navigate('/');
        } catch (error) {
            console.log(error);
        }
        
    }

    return (
    <header>
        <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
                <Container>
                    
                    <Navbar.Brand href='/'>Rent Me</Navbar.Brand>
                    {/*<figure>{userInfo?.firstName?.charAt(0)?.toUpperCase() ?? 'U'}</figure>*/}
                    
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            {userInfo ? (<>
                                <NavDropdown title={userInfo.name} id="username">
                                    <LinkContainer navigate to='/profile'>
                                        <NavDropdown.Item>
                                            Profile
                                        </NavDropdown.Item>

                                    </LinkContainer>
                                    <NavDropdown.Item onClick={logoutHandler}>
                                        Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            </>
                            ) : (
                                <>
                            <LinkContainer to="/login">
                                <NavLink to="/login">
                            <FaSignInAlt /> Sign In
                            </NavLink>
                            </LinkContainer>
                            <LinkContainer to="/register">
                            <NavLink to="/register">
                                <FaSignOutAlt /> Sign Up
                            </NavLink>
                                        </LinkContainer>
                                </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>

        </Navbar>
    </header>
    
  )
}

export default Header;