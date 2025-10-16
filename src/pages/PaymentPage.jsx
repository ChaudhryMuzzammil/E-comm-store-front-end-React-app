import React, { useState,useEffect, Fragment } from 'react';
import { Elements} from '@stripe/react-stripe-js';
import PaymentForm from '../components/Cart/PaymentForm';
import FooterDesktop from '../components/common/FooterDesktop';
import FooterMobile from '../components/common/FooterMobile';
import NavMenuDesktop from '../components/common/NavMenuDesktop';
import NavMenuMobile from '../components/common/NavMenuMobile';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import { Container } from 'react-bootstrap';

const PaymentPage = (props) => {
  
  const User = props.user;
  const stripePromise=loadStripe("pk_test_51MqItYJqWDi2aQDh29AcZKcHvM9t4CuJa3bEXhgS4xNoIg0wM9l6sqZrzk7CiopJDFMiaDICXPdzqZqbXNmWghEZ00cbtYWIlR");          
  
  const[clientSecret,setClientSecret ]=useState('');   

  // useEffect(() => {
  //   axios.get('http://127.0.0.1:8000/api/key', [])
  //     .then(response => setStripePromise(loadStripe(stripePromise))
  //     )
      

  //     .catch(error => console.log(error));
  // }, []);
  // console.log(stripePromise);
  
  useEffect(() => {
    axios.post('http://127.0.0.1:8000/api/payment-intent')
      .then(response => setClientSecret(response.data.client_secret))
      .catch(error => console.log(error));
  }, []);

const options = {
    // passing the client secret obtained from the server
    clientSecret: clientSecret,
  };
          return (
              <Fragment> 
               <div className="Desktop">
                <NavMenuDesktop /> 
               </div>

               <div className="Mobile">
               <NavMenuMobile />  
               </div>                       
               
               <Container>
               <Elements stripe={stripePromise} options={options}>
               <PaymentForm   user={User}/>

              
               </Elements>
               </Container>
               <div className="Desktop">
               <FooterDesktop/>
               </div>

               <div className="Mobile">
               <FooterMobile/>
               </div>
               
          </Fragment>
          )
     
}

export default PaymentPage;
