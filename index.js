// express  use server start
//import 
const express = require('express')
const app = express()  //app
const port = 3000

//json
app.use(express.json())

let userData = [
    {
        id: 1,
        name: "ali"
    },
    {
        id: 2,
        name: "Ahmed"
    }
]
//post  end point
app.post('/create-user',(req,res)=>{
    console.log(req.body) 
    userData.push(req.body)   
    res.json({message:'post created',post:req.body})
})

//get  end point
app.get('/user', (req, res) => {
    res.json({ status:"success",data:userData })
})

//update    url/:id   paramas
app.put('/update-user/:id',(req,res)=>{
    console.log(req.params.id)
    let user=userData.find((e)=>e.id==req.params.id);
    if(!user){
        res.status(404).json({message:'user not found'})
    }else{
        //update
        user.name=req.body.name
        res.json({message:"update user",data:user})
    }
})



// delete end 
app.delete('/delete-user/:id',(req,res)=>{
    console.log(req.params.id)  //2
    //             {1}{2}              1!=2         T
    let user= userData.filter((e)=>e.id!=req.params.id)
    console.log(user)
    userData=user
    res.json({message:"delete user"})
})


app.listen(port, () => {
    console.log('server is running ', port)
})



// array : push,