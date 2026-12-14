const isAuthenticated = async () => {
    try {
        const res = await fetch('http://localhost:3000/auth-status', { credentials: 'include' });
        if (res.ok) {
            return true;
        } else {
            return false;
        }
    } catch (err) {
        return false;
    }
};

export default isAuthenticated;