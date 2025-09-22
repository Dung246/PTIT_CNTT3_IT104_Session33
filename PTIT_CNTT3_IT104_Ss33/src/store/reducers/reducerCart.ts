const initialStat={
    carts:
    [
        {
            id:1,
            name:"cake",
            price:10,
            quantity:15,
        },
        {
            id:2,
            name:"Hamburger",
            price:15,
            quantity:32,
        },
        {
            id:3,
            name:"Pizza",
            price:20,
            quantity:5,     
        },
        {
            id:4,
            name:"Bread",
            price:25,
            quantity:8,
        }
    ]
}
type Action={
    type:string,
    payload ?:any
}
 export const reducerCart=(state=initialStat,action:Action)=>{
    switch(action.type){
        case "INCREASE":{
            const newCart=[...state.carts];
            const index=newCart.findIndex((item)=>item.id===action.payload.id);
            if(index>=0){
                newCart[index].quantity+=1;
            }else{
                const newItem={...action.payload,quantity:1};
                newCart.push(newItem);
            }
        }
        default:{
            return state;
        }
        
    }
}