import Navbar from "./Navbar";

const AppLayout = ({ children }) => {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="main-content">{children}</main>
        </div>
    );
};

export default AppLayout;
