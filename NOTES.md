One of the biggest challenges was debugging route handler errors. 
Many of the issues came from mismatched exports between controllers and routes. 
I learned that Express requires route handlers to be actual functions, and if a file exports nothing or a wrong name, the app crashes.

Another challenge was setting up session storage correctly using connect-mongo. 
I also learned the importance of environment variables and how dotenv loads them.

Overall, this project helped me understand how the front-end and back-end communicate through REST APIs.