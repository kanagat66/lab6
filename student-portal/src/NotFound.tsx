import './App.css';

function NotFound() {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <div className="error-code">404</div>
                <h1>Page Not Found</h1>
                <p>Sorry, the page you are looking for does not exist.</p>
                <a href="/" className="back-button">Go Back Home</a>
            </div>
        </div>
    );
}

export default NotFound;