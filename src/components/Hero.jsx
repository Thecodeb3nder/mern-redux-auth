import { Container, Card, Button } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";


const Hero = () => {


  return (
      <div className='py-5'>
          <Container className="d-flex justify-content-center">
              <Card className='p-5 d-flex flex-column align-items-center hero-card bg-light w-75'>
                  <h1 className="text-center mb-4 ">Rent Me</h1>
                  <p className="text-center mb-4">
                        Your one-stop solution for hassle-free rentals. If you're looking to rent a car, apartment, or equipment, we've got you covered with a seamless and secure experience.
                  </p>
                  
                  <div className="d-flex">
                      <LinkContainer to='/login'><Button variant='primary' href='/login' className="me-3">
                          Sign In
                          
                      </Button>
                      </LinkContainer>
                      <LinkContainer to='/register'>
                      <Button variant='secondary' href='/register' className="me-3">
                          Sign Up
                          
                          </Button>
                    </LinkContainer>
                  </div>
              </Card>
              
          </Container>
      </div>
  )
}

export default Hero