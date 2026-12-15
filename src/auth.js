const AUTH0_URL = process.env.AUTH0_URL

// Requests a Bearer token from Auth0 with the OAuth 2.0 client-credentials grant.
// Uses Node's built-in fetch (Node 18 or later).
async function authenticate() {
    let body
    try {
        const response = await fetch(AUTH0_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                client_id: process.env.AUTH0_CLIENT_ID,
                client_secret: process.env.AUTH0_CLIENT_SECRET,
                audience: process.env.AUTH0_DOMAIN,
                grant_type: 'client_credentials'
            })
        })
        body = await response.json()
    } catch (error) {
        // fetch reports network failures as "fetch failed" with the underlying error in `cause`
        console.log("Error: " + (error.cause || error))
        throw new Error("Authentication Failed")
    }

    if (body.error) {
        console.log("Error: " + body.error)
        throw new Error("Authentication Failed")
    }
    return body.access_token
}

exports.authenticate = authenticate;
