const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://kifdirector:hcp7aP70ziJ3WNma@kif.dbskxmo.mongodb.net/KIF?retryWrites=true&w=majority&appName=KIF");  


// mongoose
//      .connect("mongodb+srv://kifdirector:hcp7aP70ziJ3WNma@kif.dbskxmo.mongodb.net/KIF?retryWrites=true&w=majority&appName=KIF", 
//      { useNewUrlParser: true, useUnifiedTopology: true })
//      .then(() => console.log( 'Database Connected' ))
//      .catch(err => console.log( err ));