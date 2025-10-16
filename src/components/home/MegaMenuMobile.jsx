import React, { Component} from 'react'
import AppURL from '../../api/AppURL';
import axios from 'axios'
import { Link } from 'react-router-dom';

class MegaMenuMobile extends Component {

     constructor(){
          super();
          this.cancelTokenSource = axios.CancelToken.source();
          this.state ={
               MenuData:[]
          }
     }

     componentDidMount(){
          axios.get(AppURL.AllCategoryDetails,{ cancelToken: this.cancelTokenSource.token }).then(response =>{ 
               this.setState({MenuData:response.data});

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

     MenuItemClick=(event)=>{
          event.target.classList.toggle("active");
          var panel = event.target.nextElementSibling;
          if(panel.style.maxHeight){
               panel.style.maxHeight = null;
          }else{
               panel.style.maxHeight= panel.scrollHeight+ "px"
          }

     }

     MegaMenu(){
          var acc = document.getElementsByClassName("accordionMobile");
          var accNum = acc.length;
          var i;
          for(i=0;i<accNum;i++){
               acc[i].addEventListener("click",function (){
                    this.classList.toggle("active");
                    var panel = this.nextElementSibling;
                    if(panel.style.maxHeight){
                         panel.style.maxHeight = null;
                    }else{
                         panel.style.maxHeight= panel.scrollHeight+ "px"
                    }
               })
          }
     }


     render() {
          const CatList = this.state.MenuData;

          const MyView = CatList.map((CatList,index)=>{
                  return <div key={index} >
                    <button onClick={this.MenuItemClick}  className="accordionAll">
                    <img className="accordionMenuIconAll" alt="image" src={CatList.category_image} />&nbsp; {CatList.category_name}
                    </button>
                    <div className="panelAll">
                    <ul>
                         {
                              (CatList.subcategory_name).map((SubList,index) => {
                               return <li key={index}><Link to={"/productsubcategory/" + CatList.category_name + "/" + SubList.subcategory_name}  className="accordionItem">{SubList.subcategory_name} </Link></li>;
                              })    
                         }    
                    </ul>
                    </div> 
                    </div>});
          
          return (
               <div className="accordionMenuDivAll">
               <div className="accordionMenuDivInsideAll">
               {MyView}
               </div>
               </div>
               )
     }
}

export default MegaMenuMobile
