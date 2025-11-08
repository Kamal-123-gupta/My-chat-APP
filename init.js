const mongoose=require('mongoose');
const Chat=require('./Models/chat.js');

main().then(()=>{console.log("connection successful");

}).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

let allChats=[{
            from:"Oggy",
            to:"Jack",
            msg:"Hello, Jack",
            created_at:new Date() // for creating random date: new Date(2020,5,5)
    },{
            from:"Jack",
            to:"Oggy",
            msg:"Hello, Oggy",
            created_at:new Date()
    },{
            from:"Tom",
            to:"Jerry",
            msg:"Hello, Jerry",
            created_at:new Date()
    },{
            from:"Jerry",
            to:"Tom",
            msg:"Hello, Tom",
            created_at:new Date()
    },{
            from:"Spike",
            to:"Tyke",
            msg:"Hello, Tyke",
            created_at:new Date()
    },{
                from:"Tyke",
                to:"Spike",
                msg:"Hello, Spike",
                created_at:new Date()
    }
];

Chat.insertMany(allChats).then((res)=>{
        console.log("All chats saved:", res);
}).catch((err)=>{
        console.log("Error saving chats:", err);
});
