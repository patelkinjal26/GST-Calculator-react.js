import React from "react";
class App extends React.Component{
  constructor(props){
    super(props);
    this.state={}
  }
  calculateGst(){
  var gst=parseInt(this.state.txt1)
  var rate=parseInt(this.state.rate)
  var gstAmount=(gst*rate)/100
  var Total=parseInt(gstAmount) +parseInt(gst)

if(!gst){
  this.setState({msg4:"Please Enter Amount",})
}else{
  this.setState({msg4:""});
  this.setState({msg:"Amount:₹" + gst})
  
}
if(!rate){
  this.setState({msg5:"Please Select Rate"});
}else{
   this.setState({msg5:""});
    this.setState({msg1:"GST:%" +rate})
}
if(!rate || !gst){
  this.setState({ msg2:"GST Amount:₹ ",msg3:"Total:₹ "})
}else{
  this.setState({msg:"Amount:₹" + gst})
  this.setState({msg1:"GST:%" +rate})
  this.setState({msg2:"GST Amount: ₹"+gstAmount})
  this.setState({msg3:"Total:₹ "+Total});
}

  }
  render(){
    return(<>
      <h2>GST calculator</h2>
      <div>Enter Amount(in INR):</div>
      <input type="text" onChange={(e)=>this.setState({txt1:e.target.value})} />
      <div style={{color:"red"}}>{this.state.msg4}</div>
      <div>Select GST Rate :</div>
      <input type="radio" value="5%" name="rate" onChange={(e)=>this.setState({rate:e.target.value})}/>5%
      <input type="radio" value="12%" name="rate" onChange={(e)=>this.setState({rate:e.target.value})}/>12%
      <input type="radio" value="18%" name="rate" onChange={(e)=>this.setState({rate:e.target.value})}/>18%
      <input type="radio" value="20%" name="rate" onChange={(e)=>this.setState({rate:e.target.value})}/>20%
     <div style={{color:"red"}}>{this.state.msg5}</div> 
      <input type="button" value="Claculate GST" onClick={this.calculateGst.bind(this)}/>
     <p>
        {this.state.msg}<br/>
      {this.state.msg1}<br/>
       {this.state.msg2}<br/>
        {this.state.msg3}

      </p>
       </>
     
    )
  }
}
export default App;