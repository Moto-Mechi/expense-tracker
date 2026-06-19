import { useNavigate } from "react-router-dom";

function BackButton(){

const navigate = useNavigate();

return(

<button
className="analytics-back"
onClick={()=>navigate("/analytics")}
>
← Go to Analytics
</button>

)

}

export default BackButton;