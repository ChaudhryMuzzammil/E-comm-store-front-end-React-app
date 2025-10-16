import React, { Component } from 'react'

class SliderLoading extends Component {
     render() {

          let isLoading = this.props.isLoading; 

          return (
               <div className={isLoading}>
 
               <div className="row">
                    

                    <div className="col-12">
                    <div className="ph-picture"></div>
                    </div>

               </div>
 
                    
               </div>
          )
     }
}

export default SliderLoading
