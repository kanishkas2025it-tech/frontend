import {useState} from "react"
import {z} from 'zod'
function Support() {
 const [email, setemail]= useState('')
 const [password, setpassword]= useState('')

 //create a zod schema
//{
//email:"chrohankumar@gmail.com",
//password:"123456789"
//}

 let userdetails=z.object({
  email:z.email(),
  password:z.string().min(8)
 })

let validated=userdetails.safeParse({
  email:email,
  password:password
})
let errors=validated.success ? {} : z.flattenError(validated.error).fieldErrors
console.log(validated)

 let sendlogindetails=async (e)=>{
  e.preventDefault()
  if(!validated.success) return
  try {
   let response=await fetch('http://localhost:3000/api/login',{
      method:'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body:JSON.stringify({email,password})
    })

   let finalresponse=await response.json()
   alert(finalresponse.msg)
   localStorage.setItem("token",finalresponse.token)
   console.log(finalresponse)
  } catch (error) {
    console.log(error)
  }
 }
  return (
   <>
   <form        onSubmit={sendlogindetails}             style={{textAlign:"center"}}   >
   <input   onChange={(e)=>{setemail(e.target.value)}}        placeholder="email"  type="text" /><br />
   {email && errors.email && <p style={{color:"red"}}>{errors.email[0]}</p>}
  
   <input   onChange={(e)=>{setpassword(e.target.value)}}                            placeholder="password" type="text" /><br />
   {password && errors.password && <p style={{color:"red"}}>{errors.password[0]}</p>}
  
   <button type="submit"   >Login</button>
  </form    >
   </>
  )
}

export default Support