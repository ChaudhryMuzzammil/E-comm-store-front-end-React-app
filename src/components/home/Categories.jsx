import React, { Component, Fragment } from 'react'
import {Container,Row,Col,Card} from 'react-bootstrap'
import AppURL from '../../api/AppURL';
import axios from 'axios'
import { Link } from 'react-router-dom';
import CategoryLoading from '../PlaceHolder/CategoryLoading';

class Categories extends Component {
     constructor(){
          super();
          this.cancelTokenSource = axios.CancelToken.source();
          this.state ={
               MenuData:[],
               isLoading:"",
               mainDiv:"d-none"
          }
     }

     componentDidMount(){
          axios.get(AppURL.AllCategoryDetails, { cancelToken: this.cancelTokenSource.token }).then(response =>{ 
                this.setState({MenuData:response.data,isLoading:"d-none",
                mainDiv:" "});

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

          const CatList = this.state.MenuData;
          const MyView = CatList.map((CatList,index)=>{
               return <Col  className="p-0" key={index} xl={2} lg={2} md={2} sm={6} xs={6}>
               <Link className="text-link"  to={"/productcategory/"+CatList.category_name}>    
               <Card className="h-100 w-100 text-center">          
               <Card.Body> 
               <img className="center" alt="image" src={CatList.category_image} />  
               <h5 className="category-name">{CatList.category_name}</h5>  
               </Card.Body>
               </Card> 
               </Link> 
               </Col> 
          })



          return (
               <Fragment>
                    <CategoryLoading isLoading={this.state.isLoading} />

                    <div className={this.state.mainDiv}>
                  <Container className="text-center" fluid={true}>
          <div className="section-title text-center mb-55"><h2> CATEGORIES</h2>
          <p>Some Of Our Exclusive Collection, You May Like</p>
          </div>

          <Row> 
               {MyView}
          </Row>

          
                    </Container>
                    </div>
               </Fragment>
          )
     }
}

export default Categories;
