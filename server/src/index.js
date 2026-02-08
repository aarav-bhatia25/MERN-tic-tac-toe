import express from "express"
import cors from "cors"
import {StreamChat} from "stream-chat";
import {v4 as uuidv4} from "uuid";
import bcrypt from "bcrypt";


const app = express();

app.use(cors());
app.use(express.json());
const api_key = "r7wmjq3m3e9n"
const api_secret = "pv6cv8acw8ssn9sratvnj25xmbbc9muwf72zsjsp2m8a8rczusm79z5kmemmau9x"

const serverClient = StreamChat.getInstance(api_key,api_secret);
app.post("/signup", async (req,res) => {
    try{
        const {firstName, lastName, userName, password} = req.body;
        const userId = uuidv4();
        const hashedPassword = await bcrypt.hash(password,10);

        await serverClient.upsertUser({
            id: userId,
            name: userName,
            firstName,
            lastName,
            hashedPassword
        });

        const token = serverClient.createToken(userId);

        res.json({token, userId, firstName, lastName, userName});
    } catch(error) {
        res.status(401).json({message: "Error signing up", error});
    }
});


app.post("/login", async (req,res) => {
    try{
    const {userName, password} = req.body;
    const {users} = await serverClient.queryUsers({name: username});
    if(users.length === 0) return res.json({message: "user not found"});
    const token = serverClient.createToken(users[0].id);
    const passwordMatch = await bcrypt.compare(password, users[0].hashedPassword);

    if(passwordMatch)
    {
        res.json({token, 
                firstName: users[0].firstName,
                lastName: users[0].lastName,
                userName,
                userId: users[0].id,
            });
    }
    }catch(error){
        res.json(error);
    }
})





app.listen(3001, () => {
     console.log("App running on port 3001");
})