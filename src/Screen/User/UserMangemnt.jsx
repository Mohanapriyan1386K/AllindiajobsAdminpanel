import { useDispatch } from "react-redux"
import CustomPageHeader from "../../Component/CustomPageHeader"
import { openModal } from "../../Redux/Reducers/modalSlice"
import ReusableCalendarTable from "../../Component/ReusableCalendarTable"

function UserMangemnt() {

  const disptch=useDispatch()

  const handleClick=()=>{
     disptch(
        openModal({
         title:"Add",
         component: "DUMMY_MODAL",
         maxWidth:"xs"
        })
     )
  }

  return (
    <div>
       <CustomPageHeader
           title={"User Mangement"}
           buttonText={"Add"}
           secondaryButtonText={"click"}
           onButtonClick={handleClick}
       />
        <ReusableCalendarTable/>

    </div>
  )
}

export default UserMangemnt