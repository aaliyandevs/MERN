import Feedback from "../models/Feedback.js";


const feedbackController = {
    addFeedback: async (req, res) => {
        try { 
            const {name, email, message} = req.body;
            await Feedback.insertOne({name, email, message});
            res.send({message: "Feedback Added Successfully"});
        }
        catch (err) {
            console.log(err);
        }
    },

    getFeedbacks: async (req, res) =>{
        try{
            const feedbacks = await Feedback.find();
            res.send({message: "Feedbacks Fetched Successfully", feedbacks});
        }
        catch(err){
            console.log(err);
        }
    }
}

export default feedbackController;