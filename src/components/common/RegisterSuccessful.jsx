import {React,Fragment} from 'react';

const RegistrationSuccessful = () => {
  return (
    <Fragment>
    <div className='registration-successful'>
     <b> <h1 className='successh1'>Registration Successful!</h1></b>
      <p className='successp'>Thank you for registering with us. You can now <a href="/login">login</a> to your account.</p>
    </div>
    </Fragment>
  );
};

export default RegistrationSuccessful;
