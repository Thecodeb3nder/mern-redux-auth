import './App.css'
import Header from './components/Header';
import { Outlet,Routes,Route, BrowserRouter } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import HomeScreen from './screens/HomeScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import RegisterScreen from './screens/RegisterScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';



function Layout() {
  return (
    <>

      <Header />
      <Container className='my-2'>
        <Outlet /> {/* Child routes will render here */}
      </Container>
     
    </>
  );
}




const App = () => {
  

  return (
    <>
      
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index path='/' element={<HomeScreen />} />
            <>
              <Route path='/login' element={<LoginScreen />} />
            <Route path='/register' element={<RegisterScreen />} />
            
            {/* Protected Routes */}
              <Route path='' element={<PrivateRoute />}>
                <Route path='/profile' element={<ProfileScreen />} />
              </Route>
            </>
          </Route>
        </Routes>

    </>
  )
}

export default App;

          
  
    