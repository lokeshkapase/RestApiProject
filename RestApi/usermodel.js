const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://lokeshkapase87_db_user:v8lKAU77RlDq69Zn@cluster0.wazm5gi.mongodb.net/');

const userSchema = mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    job_title: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("users", userSchema);