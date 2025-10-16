import React, { Component } from 'react'
import { Fragment } from 'react'
import {Container,Button, Row, Col,Card,ListGroup,ListGroupItem} from 'react-bootstrap';
import { Redirect } from 'react-router';
import { withRouter } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Noimage from '../../assets/images/no-profile-pic-icon-7.jpg'
class Profile extends Component {
     constructor(props) {
          super(props);
      
          this.state = {
            image: null
          };
        }

        
  handleImageChange = (event) => {
     this.setState({
       image: event.target.files[0]
     });
   };
 
   handleImageSubmit = async (event) => {
     event.preventDefault();
 
     const formData = new FormData();
     formData.append('image', this.state.image);
     formData.append('email', this.props.user.email);

 
     try {
       const response = await fetch('http://127.0.0.1:8000/api/upload-image', {
         method: 'POST',
         body: formData
       });
 
       const data = await response.json();
       console.log(data);
       this.props.history.push('/profile');
     } catch (error) {
       console.log(error);
     }
   };

     render() { 

          let name;
          let email;
          if(this.props.user){
               name = this.props.user.name;
               email = this.props.user.email;
          }

          if(!localStorage.getItem('token')){
               return <Redirect to="/login" />
          }


          return (
              <Fragment> 
     <div className="section-title text-center mb-55"><h2>User Profile Page</h2>         
          </div>

          <Container>
               <Row>

                    <Col lg={4} md={12} sm={12} >

                    <Card style={{ width: '18rem' }}>
    <img alt="Profile Image"
          className="rounded-circle img-thumbnail center"
          style={{ width: '250px', height: '250px', objectFit: 'cover' }} src={this.props.user.profile_photo_path ||  Noimage} />
    <br/>
    </Card>
                    </Col>
                    <Col lg={8} md={12} sm={12} >
                <ul className="list-group">
                  <li className="list-group-item">Name :  {name} </li>
                  <li className="list-group-item">Email :  {email} </li>
               </ul>
                    </Col>
               </Row>
               <Col lg={3} md={3} sm={3}> 
    <Button className='cart-btn'> <Link className="text-link" to="/orderlist"> Order List </Link> </Button>
    </Col>
          </Container> 
          <br/>
          <Container>
          <Row>
          
          <Col lg={4} md={12} sm={12} >
          <form onSubmit={this.handleImageSubmit}>
          <input type="file" className='form-control mb-0' onChange={this.handleImageChange} required/>
          <input type="hidden" value={email}/>
          <button className=' btn cart-btn mt-0' type="submit">Upload</button>
          </form>
          </Col>
          </Row>
          
           </Container>
              </Fragment>
          )
     }
}

export default withRouter( Profile);
