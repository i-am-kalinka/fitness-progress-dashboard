import dotenv from "dotenv";

dotenv.config({
    path: './.env'
});

// const startServer = async () => {
//     try {
//         await ...

//         app.on("error", (error) => {
//             console.log("ERROR", error);
//             throw error;
//         });

//         app.listen(process.env.PORT || 8000, () => {
//             console.log(`Server is running on port: ${process.env.port}`);
//         })
//     } catch (error) {
//         console.log("... connection failed!!", err);
//     }
// }

// startServer();


/*
app.get('/food/:fdcid', (req, res) => {
    const id = Number(req.params.fdcid)

    // This would be obsolete with a database
    const foods = [
        {id: 1, name: 'banana'},
        {id: 2, name: 'strawberry}
    ];

});
*/