// import { info } from "./data";
const UsersList = (props) =>  {
    // console.log(props)
    const {name,age,image} = props.item;
    return (
              <div className="flex">
                 <img  className = "h-20 w-20 rounded-full m-4 "  src = {image} alt = "user-image"/> 
                 <div className="flex flex-col justify-center">
                      <p>{name}</p>
                      <p>{age} Years</p>
             </div>
         </div> 
    )
}


export default UsersList;