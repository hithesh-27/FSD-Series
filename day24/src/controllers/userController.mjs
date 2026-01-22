const userDetail=(req,res)=>{
    res.send(
        {
            name:"Hithesh Gowda",
            company:"Adda247"
        }
    );
}

const createUser=(req,res)=>{
    let data=req.body;
    console.log(data);
    res.send(data);
}
let obj={
    "India":"Hey i am Indian",
    "USA":"Hey i am American",
    "china":"Hey i am Chinese"
}
const getUser=(req,res)=>{
    let paramData=req.params;
    let queryData=req.query;
    console.log(queryData)
    console.log(obj[paramData.name]);
    res.send({"status":"ok",intro:obj[paramData.name],name:queryData.name})

}
export {userDetail,createUser,getUser};