1.  Express is a nodejs framework build on nodejs with a higher level of abstraction
2.  res.status(200).send('hello from the server side'); we are sending the status code along with the response.
3.  A piece of software that can be used by another piece of software for communicating woth each other.
4.  when we are doing dom manipulation we are actually using the DOM API provided by the browser.
5.  If we create a class , then its methods will be API for the objects of this class.
    An API is simply a set of operations that other code can use.
6.  REST: representational state transfer is a way of building web API's. (How we make Api's and how those can be used by other applications)
7.  use http methods and json data format.
8.  PUT and patch ( put -> send entire updated object , patch->send only the significant part of the object)
9.  what we write after out http://localhost.. is our API endpoint where will implmeent CRUD actions.
10. JSON is different than normal javascript object , here all the keys have to be string , so :
    normal js= class:"object",
    json= "class":"object"
11. A common josn response formatting is jsend , where we first send a data status(success or failure), then envelope our original data into a new object.
12. State: A state is any piece of information that might change over time.
13. A stateless rest API means that all state is handled on the client . Each request must contain all the information necessary to process a certain request and server should not havre to remember previous requests.
14. When we use stateful apps , we actually send our data once when we enter the application(like session or cookie id ) and our server remembers this for every future request , but in stateless requests we actually send the whole data in our request , this is not more efficient but more scalable , this means that when we have larger serveers seperated by load balancers , we would actually be sending the whole data , so each server does not question "who are you?"
15.

Writing routes :

1. Always write version of your code like tours/v1/.. so that if we want to test some changes then we can do so by creating v2 without breaking any other page uses v1.
2. We use JSON.() whenever we want to use json data that comes as a response to the API endpoint
3. Our code is like saying take this data conver it into josn format and then send it to the client upon hitting this ednpoint , always remember that while making the backend we should think like we are sending the client data, think as we are the server and a client will request us for data.
4. For a post request we will be sending data from the client to the server , so all the data here will be stored in the request body.
5. A middleware can change upcoming request data. Express.json middleware adds the incoming data to the request body.(It has properties like .body that can be attached to the req body).
6. Express.json will convert the data send by client in from of JSON to simple javascript object.
7. If we are inside a callback function which is generally used to run asynchronous code , so we can never really write synchronous code inside of it.
8. 200: ok
   201: created
9. we can use url paramtrs to get specific data , like api/v1/tours/:id this can later be accessed using req.params(parameters);
   we can make a parameter optional by adding :id? ,? to the end this won't break our request.
   We no longer use optional paramters , we use query paramters like /api/5?x==abc , so the next part of the id is a query as a paramter which we can use to get specific data out of our page , and we do not actually code it into our route.
   So , we do not write query params , as a user we select suppose difficulty as easy or hard and this will get embedded to our url as a query param.
10. req.params is a string so when we have to perform operations on the if we mulitply req.params.id\*1 and this converts it into a integer.
11. SO there is a diff between passing the function hello and calling the function(), passing the function works when the outer function is executed , but when you call a function even inside another fn it will immidiately run it no matter where it is.

Middlewares:

12. In express everything is a middleware , all middleware in our app is called middleware stack.
13. Middleware are chianed with next() written at the end of the middleware which sends the req and res object to the next middleware in the stack , so that is the nect middleware in the code sequentially.
14. res.json will end the req res cycle so always remember that the function you are using res.json or res.send is the last fucntion in your whole application.

15.Morgan is a logger middleware that shows us the status code and the time it took ot execute.

16.We create a router group for same type of routes like for users , we can create const userRouter=express.router(); , this will create a router that we can use in place of app i.e in place of app.route() we write userRouter.route() , also after we create this middleware we use it on our specific route , i.e :
now /api/v1/user becomes the parent route so inside userRoute.route we only write '/' for this route , and we use it as :

                  app.use('/api/v1/user',userRoutes);

        =>>> This is called mounting of routes.It means attaching a router to a specific route

17. users.push(newUser); this only updates the user in the ram therefore we need to update the user in the main file too , so we use writeFile
18. Inside your Node.js program (tours)

When you do something like:

const tours = require('./dev-data/data/tours-simple.json');

Node reads the JSON file and automatically parses it into a JavaScript object/array.

So although the file contains JSON, the variable tours is not JSON anymore.

19. While exporting a file we actually export it like module.exports()=router , here we are exporting the router object that we will require to import in the out app.js.
20. We can get access to param coming in our request using Router.param() middleware.
    exports.checkID = (req, res, next, val) => {
    if (id > tours.length) {
    return res.status(404).json({
    status: 'failed',
    message: 'could not find id',
    });
    }
    next();
    };
    for example this param middleware that we use for checking errors in our code before hitting our api endpoint.

21 . We generally use diff configuration for diff environments , i.e like use mongodb for testing and neon db when our env is set to production.

22. server.js starts the application by loading app.js and starting the server.
    require() connects all files (app.js → routes → controllers → models) by importing their exports.
    Incoming requests follow this chain until the appropriate controller handles them and sends the response.
23. This is how to get values from env file and use it in our server.js file : const DB = process.env.DB.replace('<PASSWORD>', process.env.DB_PASSWORD);
    mongoose.connect(DB).then((con) => console.log(con.connections));

24 .
ORM (Object Relational Mapping) is used with SQL databases (like MySQL and PostgreSQL), while ODM (Object Document Mapping) is used with NoSQL databases (like MongoDB).
ORM maps objects to database tables and rows, whereas ODM maps objects to MongoDB documents and collections.
Examples: ORM → Sequelize, Hibernate; ODM → Mongoose.

25. Schema is where we model our data by describing the structure of data , default values and validation
26. We create a model using a schema , it is actually a wrapper for the schema , providing an interface to db for crud.
27. A model is like a blueprint of a document in mongo , like classes are a blueprint of an object. To create a model we need a schema so :
    schema=>model=perform CRUD operations using models , we use it describe our data , put constraints and validate our data.
28. To create a schema use :
    const schema = new Mongoose.schema{},
    To create a model out of this schema :
    const model=Mongoose.model('Tour',schema);
29. In mongoose we do not need to create a document ( a table in rdbms) , we can simply write a schema and when we create a model out of that schema , we get a value.
30. fat models/thin controllers : keep as much as buisiness logic possible in the models and keep the controllers clean and simple. Controllers should only contain application logic that is the logic concerned with basic implementations like route handlers, etc . A model should have buisiness logic that is the problems that we will be solving like creating a new tour , form validation ,etc.

//VVVVVV IMPORTANT
Suppose we have a normal function and an async function.

When either function is called, both are pushed onto the Call Stack and each gets its own execution context.

A normal function executes completely from top to bottom and is then popped off the Call Stack.

An async function also starts executing exactly like a normal function. There is nothing special about it until it reaches an await.

When JavaScript encounters:

const data = await fetch(url);

the following happens:

fetch() asks the browser (or Node.js) to start the network request.
fetch() immediately returns a pending Promise.
Since the Promise isn't resolved yet, V8 suspends the async function.
Before removing it from the Call Stack, V8 saves its entire execution context (local variables, lexical environment, and the exact point where execution should resume).
The async function is popped off the Call Stack, allowing JavaScript to continue executing any other synchronous code.

While the network request is happening, the browser (or Node.js), not V8, performs the asynchronous work. During this time, JavaScript is free to execute any other functions that are called.

When the asynchronous operation finishes, the browser resolves the Promise. V8 then takes the continuation of the suspended async function (not the whole function from the beginning) and places it into the Microtask Queue.

Once the Call Stack becomes empty, the Event Loop notices that there is a pending microtask. It moves the continuation back onto the Call Stack, restores the saved execution context, supplies the resolved value to the await expression, and execution continues from the line immediately after the await, not from the beginning of the function.

The Event Loop continuously checks whether the Call Stack is empty. If it is, it first moves all pending tasks from the Microtask Queue to the Call Stack (one at a time). Only after the Microtask Queue is empty does it move one task from the Callback (Macrotask) Queue to the Call Stack. This process repeats continuously.

31. res.json perfroms json.stringify internally to convert our code in plain jsobject to json.

32. When we hit const newTour = await Tour.create(req.body); in TourCOnt in create tour , this creates a new set of values using Tour model with TourSchema.
33. If we pass something in our body that is not in our schema , it is then ignored during data creation.
34. When we want things sequentially we use functions , inside another function.
35. When JavaScript reaches an await:

It pauses the current async function.
The current execution frame for that async function is removed from the call stack.
The call stack becomes free, so JavaScript continues executing other code.
When the awaited Promise resolves, the rest of the async function is scheduled as a microtask.
Once the call stack is empty, the event loop takes that microtask and puts the async function back on the call stack to continue.

// Modelling data

35. We actually create a schema and according to the key values in the schema we try to pass the values , if any extra values is defined in our schema that we are not sending in our req.body , then either its default value is shown or else the error message

36. const importData = async () => {
    try {
    await Tour.create(tours);
    console.log('✅ Data successfully imported!');
    } catch (err) {
    console.error(err);
    }
    process.exit();
    }; when we run this beacause of the Tour.create a new tour collection is created in our db.

37. req.query() provides us with whatever query is coming in our route endpoint , at route endpoint a query would look like /route?difficulty=value?rating=value
38. In our app the data flows like server.js->app.js->routes->controller->model

39.Mongoose functions :(tour is the model name),
_ tour.create() -> create a tour
_ tour.find() ->return all the value in the tour collection 40. So tour is only the model , think of it like a js class and it has methods like .find(),.create() etc , so when we write tours.find() it searches for the route handler associated with it (app.use()) and calls the db with the collection name with a query like db.collectionName.find();

41. when we create a shallow copy , we only copy the primitives , so the new variable has access to its own primitive top level value , but if there is a nested object then both the varibles will point towards the same object , essentially both will have the same value for the nested object changing one will ultimately change it.

42.     localhost:3000/api/fields?duration[gte]=5&time=less ,
    so we write gte , gt,lt and lte like this , this is advanced filtering
43. Writing await before a function will execute the query but without it , it will act like a set of instructions to run the query , it will be a query object(thenable in mongoose).
44. adding (-) to a field actually does the opposite , if name means include name , -name means exclude it
45. If we want to exclude any fields from our schema in the api , we write select:false in the specific schema.
46. Pagination is showing only a limited amount of results per page, skip ,page=nth page , limit=no of results
    47.req.query.page , so anytime we have something in the request queries it gets tranformed into a object like
    {
    page:'2'
    }
    now we can use req.query.page for operations
47. skip is (page-1)\*limit
48. await is also use to pause a code inside async till that value is acheived and also used in place of .then() to consume a promise.
49. What we do in alias is , we first create a middleware in our controller that we want to use on a specific route ,so this must run before running the main middleware , like get all tours in this case , so when we want specific tours from the tours data we first make a route, fix the sorting limit and paginarion and run it as a middlware before the main middlware.
50. In my controllers , we actually manipulate the query at every filtering sorting and pagenation , instead what we intend to do is , create a class and manipulate this query as much as possible.

51. So query~tour.find() actually returns a mongoose query object that is a list of methods you can select from find(),
    sort(),
    select(),
    skip(),
    limit(),
    exec(),
    ...
52. Aggregation is calculating sum, avergae ,min , max etc. It means collecting a lot of things together and summarising them , so in mongoDb aggregation we take a document and calculate vallues based on keys , and calculate things like avg , min , max ,etc. now a pipeline is a group of stages , we create a pipeline so that when an user hits a route the value that he wants goes through all of these stages step by step.

53. Aggregation pipelines create a new document.

54.Virtual properties are properties that we want our document to have but we do not want to store them in our database , so we use them in our schema 55. //we use regular function because in a arrow function the this points towards its lexical parent , so in a regular fn if it points to the parent object in the arrow fn it points to the outer function if there is no outer function then this=undefined and also objects do not create a this variable

55.Four types of middleware in mongoose , document , query , aggregate and model.
56.Validation is checking if the required input data is given to us and sanitization is checking if there is any malicious code being sent.

57. 200 : OK
    201 : Created
    204 : no data
    400:Bad request
    401:Unauthorised
    403:forbbiden
    404: Not found
    500:Internal Server error
    300-399:routing errors like permanently routed or temporiraly shifted
58. We can write custom validators in our schema objects using validate:function()

Debugging :

59. In ndb , we have something called breakpoints that we can specify , these are basically points where our code will stop its execution
60. req.body if we want the data attached in the body
    req.params if we send any paramter in the body
    req.query if we write a query for like filtering or sorting data , or if we are sending specific data in the route
61. We can selected all the routes in that are not defined using app.all("\*",fn());
62. Operational errors are the erorrs that the user can make , like writing a wrong route while programming errors are generally made by us developers like trying to access an undefined varible , or using await instead of async
63. When we use next(err) js assumes that it refers to the global error handling middleware.
64. PUT is replacement so we replace the entire object with what we are sending in the body , whereas patch is a update where a specific objects remians same and only certain fields are updated.
65. If we declare a function async it automatically returns a promise , it is upto us if we require to put await somewhere in between , else don't use async.Unless a function explicitily returns a promise.
    explicitily returning a promise :
    function getData() {
    return new Promise((resolve, reject) => {
    // do something asynchronous
    });
    }
66. process.on('unhandledRejection', (err) => {
    console.log(err.name, err.message);
    }); this is a global level function that will handle any unhandeled exception that might appear in our code , like if we write our uri and password wrongly or anything like that which is not part of our codebase
    .
67. We use server.close(() => {
    process.exit();
    }); so server is assigned a server object by app.listen so when we try to do server.close it waits for the tasks currently in the event loop to finish and then shuts down the server.
    68.To validate an email field always use validate.isEmail , using validate:[] using npm validate package

        never use a arrow function if you want to create a this keyword , arrow functions do not have their own this keyword

68. Auth steps:
    -> Create user model and user controller
    ->use bycrpt on our passwords , it salts and hashes the password , salting means it adds random Strings to our password and then hashes it
    ->We hash using bcrypt.hash(password,cost) , this cost factor tells us how expensive hashing our password will be , we deliberately keep it a larger number so this num means 2^num cost on the cpu so any attacker would have to wait a lot of time just to hash one password.
    ->In advanced authentication we use hashing in our model , so it means whenever the user changes some thing we run a prehook , so if the password isModified hash it and if another other field like name or email is modified we do not really hash the password again.
69. JWT is stateless that means we do not need to store any extra information in our server as sessions , restful api has to be stateless hence we use this in place of storing user information as sessions on our server.

////////

70. AUTHENTICATION FLOW :
    ->User tries to login into the site using their login details.
    -> So first we encode the users details and it is stored in our payload and the header contains details like the algorithm used for encryption etc. now this header+payload+the jwt_secret stored as our env varible (stored in our server) creates the signature , this signature + our header+payload creates a jwt which is sent to the client.
    ->So next time whenever the client wants to go to a protected route they send the token , this token is taken and the payload and signature are sepearted using the payload+header+our signature in our server we send create a signature , if this signature matches our original signature which is present in the jwt token then the user is allowed access.
    ->This is done at every protected route.
71. A great way to hack someones website is to see their confirmPassword field most of the nwebies forget to set it to undefined hence we can access it

72.To sign a token we use jwt.sign(payload,secret,expiresin(genrally a callback))
73.The jwt send by the server is stored in the websites local Storage or cookies.
