import axios from "axios";

function Payment(){
function handleorder(){
   const order= JSON.parse(localStorage.getItem("order"));
   
}
    return(<>
    here is the payment page
    <form action="" onSubmit={handleorder}>
        <button>Order</button>
    </form>
    </>)
}