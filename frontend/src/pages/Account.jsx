import { useEffect } from "react";
import isAuthenticated from "../utils/isAuthenticated";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";
import avatar from '../assets/avatar.png';
import Footer from "../components/Footer";

function Account() {
    const navigate = useNavigate();
    const [user, setUser] = useState({});

    useEffect(() => {
        (async () => {
            if (!await isAuthenticated()) {
                navigate('/', { replace: true });
            }

            const res = await fetch('http://localhost:3000/account', { credentials: 'include' });
            const json = await res.json();
            setUser(json);
        })();
    }, []);

    return (
        <>
            <Navbar />

            <main className="d-flex align-items-center justify-content-center vh-100">
                <div className="p-5 border rounded bg-light">
                    <img src={avatar} alt="[Avatar]" className="mb-3" width={300} height={300} />
                    <hr />
                    <p><b>Full Name: </b>{user.fullName}</p>
                    <p><b>Email: </b>{user.email}</p>
                    <p><b>Date Joined: </b>{user.createdAt}</p>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default Account;