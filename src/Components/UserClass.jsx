import React from "react";
import "./About.css"
class UserClass extends React.Component{
    constructor(props){
        super(props)
        this.state = {
            count : 0,
            count2 : 0
        }
    }
    render(){
        const {name, contact, location} = this.props
        const {count, count2} = this.state
        return(
            <div className="user-cards">
                <h3>Name: {name}</h3>
                <h3>Location : {location}</h3>
                <p>contact : {contact}</p>
                <h2>Count: {count} </h2>
                <h2>Count2: {count2} </h2>
            </div>
        )
    }
}

export default UserClass