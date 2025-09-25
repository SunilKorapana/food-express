import { use } from "react"
import "./Error.css"
import { useRouteError } from "react-router-dom"
export default function Error(){
    const err = useRouteError()
    return(
        <div id="container" >
        <h1 id="error-code">404</h1>
        <h2 id="error-message">Oops! Page Not Found</h2>
        <p id="error-description">The page you are looking for might have been removed or is temporarily unavailable.</p>
        <p id="error-description">{err.status}: {err.statusText}</p>
        <a id="home-link" href="/">Go Back Home</a>
    </div>
    )
}