import React from "react";
import { Outlet} from "react-router-dom";

const Index = () => {
    if (localStorage.getItem('token') != null) {
        return (
            <div>
                <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
                    <div className="container-fluid">
                        <a className="navbar-brand" href="#">Navbar</a>
                        <button className="navbar-toggler-icon">

                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavAlMarkup">

                            <div className="navbar-nav">
                                <a className="nav-link active" href="/admin/home">Home</a>
                                <a className="nav-link" href="/admin/tamu">Tamu</a>
                                <a className="nav-link" href="/admin/user">User</a>
                            </div>
                        </div>
                        <span className="d-flex">
                            <a className="btn btn-primary" href="/logout">Logout</a>
                        </span>
                    </div>
                </nav>
                <div className="container mt-2">
                    <div className="row">
                        <div className="col">
                            <Outlet/>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Index;