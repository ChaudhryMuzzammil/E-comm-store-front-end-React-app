import React, { Component, Fragment } from 'react'
import {Container,Row,Col} from 'react-bootstrap'
import HomeSlider from './HomeSlider'
import AppURL from '../../api/AppURL';
import axios from 'axios'
import SliderLoading from '../PlaceHolder/SliderLoading';

class HomeTop extends Component {

     constructor(){
          super();
          this.cancelTokenSource = axios.CancelToken.source();
          this.state ={
               MenuData:[],
               SliderData:[],
               isLoading:"",
               mainDiv:"d-none"
          }
     }

     componentDidMount(){
          axios.get(AppURL.AllCategoryDetails, { cancelToken: this.cancelTokenSource.token }).then(response =>{ 
                this.setState({MenuData:response.data});

          }).catch(error=>{
               if (axios.isCancel(error)) {
                    console.log('Request canceled:', error.message);
                  } else {
                    console.error('Error fetching data:', error);
                  }
          });

          axios.get(AppURL.AllSlider, { cancelToken: this.cancelTokenSource.token }).then(response =>{ 
               this.setState({SliderData:response.data,isLoading:"d-none",
               mainDiv:""});

         }).catch(error=>{
          if (axios.isCancel(error)) {
               console.log('Request canceled:', error.message);
             } else {
               console.error('Error fetching data:', error);
             }
         });
     }

     componentWillUnmount() {
          this.cancelTokenSource.cancel('Component is unmounting');
        }


     render() {
          return (
               <Fragment>
               <SliderLoading isLoading={this.state.isLoading} />

               <div className={this.state.mainDiv}>
                              <Container className="p-0 m-0 overflow-hidden" fluid={true}>
                              <Row>
                             <Col></Col>
                              <Col className='rounded' lg={10} md={10} sm={10}>
                              <HomeSlider data={this.state.SliderData} />
                              </Col>
                              <Col></Col>
                         </Row>
                    </Container>
                    </div>
               </Fragment>
          )
     }
}

export default HomeTop
