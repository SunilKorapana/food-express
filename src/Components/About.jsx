import UserClass from "./UserClass"

export default function About(){
    return(
        <div style={{margin: 20}}>
            <h3>About Us 😊</h3>
            <h3>This is a food ordering site build using Swiggy API</h3>

            <UserClass  name={"Korapana Sunil"} location={"Rayagada, Odisha"} contact={"8457005153, sunilkorapana@gmail.com"}/>
        </div>
    )
}