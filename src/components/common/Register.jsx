import React, { useState, Fragment } from 'react'
import { Container,Row,Col, Form,Button } from 'react-bootstrap'
import { Link, useHistory } from 'react-router-dom'
import AppURL from '../../api/AppURL';
import Login from '../../assets/images/login.png'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useForm} from "react-hook-form";

const Register= () =>  {

     const history = useHistory();
     const [message,setMessage]=useState('');
     
     
      // Register Form Submit Method 
      const formSubmit = (data) => {
             axios.post(AppURL.UserRegister,data).then((response) =>{ 
            if(response.status===200)
            {
               history.push('/registersuccessful');
               toast.success("Email Varification link is sent on your email address",{position: "top-center" });}})
               .catch(error=>{
                    setMessage({message: error.response.data.message});});}
          /// After Login Redirect to Profile Page 
          // if(this.state.registered){
          //      return <Redirect to={'/login'} />
          // }
          const { register, handleSubmit, formState : {errors}} = useForm ();
          return (
               <Fragment>
               <Container> 
               <Row className="p-2">
                    <Col className="shadow-sm bg-white mt-2" md={12} lg={12} sm={12} xs={12}>
                         <Row className="text-center">
                              <Col className="d-flex justify-content-center" md={6} lg={6} sm={12} xs={12}>
                                   <Form className="onboardForm" onSubmit={handleSubmit(formSubmit)} >
                                   {message.message && <div className='error'><p><b> { message.message }</b> </p> </div>}
                                        <h4 className="section-title-login"> USER REGISTER </h4>
                                        
                                             <input className="form-control m-2" type="text" name='name' placeholder="Enter Your Name" {...register("name", { required:true, minLength:3, maxLength: 100 })}   />
                                             {errors.name && <p className='error text-start mb-0 '><b>Name is required. Length : 3-100 </b></p>}

                                             <input className="form-control m-2" type="email" name="email" placeholder="Enter Your Email" 
                                             {...register('email', {
                                             required:true,
                                             pattern: {value: /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                                             message: 'Please enter a valid email',}, })} />
                                             {errors.email && <p className='error text-start  mb-0 '><b>E-mail is required</b></p>}

                                             <input className="form-control m-2" type="password" placeholder="Enter Your Password" name='password' {...register("password", { required:true ,minLength:8, maxLength: 20 })} />
                                             {errors.password && <p className='error text-start  mb-0 '><b>Password is required. Length : 8-20</b></p>}

                                             <input className="form-control m-2" type="password" placeholder="Confirm Your Password" {...register("password_confirmation", { required:true ,minLength:8, maxLength: 20 })}  />
                                             {errors.password_confirmation && <p className='error text-start  mb-0 '><b>Password is required. Length : 8-20</b></p>}

                                             <Button type="submit" className="btn btn-block m-2 site-btn-login"> Sign Up </Button>
                                             <br></br> <br></br>
                                             <hr />
                                             <p> <b> Forget My Password? </b><Link to="/forget"><b> Froget Password </b> </Link> </p>

                                             <p> <b> Already Have An Account ? </b><Link to="/login"><b> Login </b> </Link> </p>
                                                            
                                   </Form>
                               </Col>
                              <Col className="p-0 Desktop m-0" md={6} lg={6} sm={6} xs={6}>
                                   <img className="onboardBanner" alt="image" src={Login} />
                              </Col>
                         </Row>
                    </Col>
               </Row>
               </Container>
               <ToastContainer />
               </Fragment>
               )
     
                         }

export default Register;
