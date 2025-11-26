import express from "express";
import dotenv from "dotenv";
import axios from "axios";
import twilio from "twilio";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({origin: "*"}));
app.use(express.json());

const port = 3000;

const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH;

const client = twilio(accountSid, authToken)


app.post('/alert', async(req, res) => {
    try {
    const {userPhoneNo, flaggedMessage} = await req.body;
    await alertParents({userPhoneNo, flaggedMessage});
    // console.log(message);
    
    res.status(200).json("Message sent successfully");       
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Unable to send message. Please register your number on twilio"});
    }

})

app.post('/moderation', async(req, res) => {
    
    const {text} = req.body;
    
    try {
        const hiveRes = await axios.post("https://api.thehive.ai/api/v3/hive/text-moderation",
            {
        input: [
          { text }
        ]
      },
            {
                headers: {
                    Authorization:`Bearer ${process.env.HIVE_API_KEY}`,
                    "Content-Type": "application/json",
                },
            }
        )

        const response = hiveRes.data;

        const flagged = response.output[0].classes.some(
            cls => 
            ['violent_description', 'child_exploitation', 'self_harm', 'self_harm_intent', 'child_safety'].includes(cls.class) &&
            cls.value === 3
        );

        console.log(flagged);
        
        res.json({flagged, text});
        
    } catch (error) {
        console.log(error);  
        res.status(500).json({success: false, message: "internal server error"});
    }
})

async function alertParents({userPhoneNo, flaggedMessage}) {
    const message = await client.messages.create({
        body: `
        Your child is in possible danger or distress.

        Flagged Message: ${flaggedMessage}
        
        Consider reaching out to them to ensure they’re okay. 
        This is just an automated alert from our parental monitoring system.
        `,
        from: process.env.TWILIO_PHONE,
        to: userPhoneNo,
    });

    console.log(message);
    
}

app.listen(port, () => {
    console.log("port is running on localhost 3000"); 
});

