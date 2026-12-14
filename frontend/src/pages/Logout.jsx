import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch('http://localhost:3000/logout', {
                    method: 'POST',
                    credentials: 'include'
                });
                if (res.ok) {
                    navigate('/', { replace: true });   
                } else {
                    const json = await res.json();
                    throw new Error(json.message);
                }
            } catch (err) {
                console.error(err);
            }
        })();
    }, []);

    return (
        <>
            Logging you out... If it takes too long try reloading this page.
        </>
    );
};

export default Logout;