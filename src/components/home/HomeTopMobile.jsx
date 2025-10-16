import React, { Component,Fragment } from 'react'
import HomeSlider from './HomeSlider'
import {Container,Row,Col} from 'react-bootstrap'
import AppURL from '../../api/AppURL';
import axios from 'axios'

class HomeTopMobile extends Component {

     constructor(){
          super();
          this.cancelTokenSource = axios.CancelToken.source();
          this.state ={ 
               SliderData:[]
          }
     }

     componentDidMount(){ 
          axios.get(AppURL.AllSlider,{ cancelToken: this.cancelTokenSource.token }).then(response =>{ 
               this.setState({SliderData:response.data});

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
        <Container className="p-0 m-0 overflow-hidden" fluid={true}>
                         <Row className="p-0 m-0 overflow-hidden"> 
                              <Col lg={12} md={12} sm={12}> 
                              <HomeSlider data={this.state.SliderData} />
                              </Col>
                         </Row>
                    </Container>
               </Fragment>
          )
     }
}

export default HomeTopMobile
