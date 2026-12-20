/**
 *API
 *  An API (Application Programming Interface) is a set of rules and protocols
 *  that allows two software applications to communicate with each other.
 *  It acts as an intermediary: one program sends a structured request,
 *  and the API returns the requested data or performs an action without
 *  exposing the internal code or database of the underlying system.
 * 
 * 
 *WEB API
 *  HTTP BASED
 *  A Web API is an API exposed over the web using the HTTP/HTTPS protocol.
 *  When a client (like a browser or mobile app) communicates with a Web API,
 *  it sends an HTTP request and receives an HTTP response—usually formatted in JSON.
 * 
 * HTTP-based Web APIs (most commonly REST APIs) rely on standard HTTP methods to specify the desired action:
 *  > GET: Retrieve data
 *  > POST: Create new data
 *  > PUT / PATCH: Update existing data
 *  > DELETE: Remove data
 * 
 * 
 * 
 *ENDPOINTS
 *  An endpoint is a specific URL where a Web API can be accessed to
 *  interact with a particular resource. If the Web API is a building,
 *  each endpoint is a specific door or counter inside that building.
 *  
    https://api.example.com/v1/users/42?include=posts
    \_____________________/\_________/ \____________/
            Base URL           Path      Query Params
 */