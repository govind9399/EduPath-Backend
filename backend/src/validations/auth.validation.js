import z from "zod";

export const registerUserSchema = z.object({
     name:z.string().trim().min(3, {message:"Name must be at least 3 characters long."}).max(15,{message:"Name must be no more than 100 characters"}),

     email:z.string().trim().email({message:"plese enter a valid email address."}).max(100, {message:"Email must be no more than 100 characters."}),

     password:z.string().min(6,{message:"password must be at least 6 characters long."}).max(15,{message:"Password must be no more than 15 characters."})
});
