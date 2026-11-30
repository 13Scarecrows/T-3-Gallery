import Link from 'next/link'

export default function NotFound(){
    return(
        <>
            <div className="flex item-center justify-center">
                <div className="drawer drawer-end">
                <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content">
                    {/* Page content here */}
                    <label htmlFor="my-drawer-5" className="drawer-button btn btn-primary justify-center">Please login to re-enter the login page</label>
                </div>
                <div className="drawer-side">
                    <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
                    <ul className="menu bg-base-200 min-h-full w-80 p-4">
                    {/* Sidebar content here */}
                    <label>Please Login to the Login Page</label>
                    <label className="label">Reason You Left the Actual Login Page</label>
                    <input type="password" className="input" placeholder="Reason" />
                    <label className="label">The Reason You Opened an Account</label>
                    <input type="password" className="input" placeholder="Reason" />
                    <label className="label">A 5 Page Apology Letter to the Dev</label>
                    <input type="password" className="input" placeholder="It Must Be Not AI Generated" />
                    <Link href="/" className="btn btn-ghost">Go to Login Page</Link>


                    {/* Right Drawer End */}
                    </ul>
                </div>
                </div>
            </div>
        </>               
    );
}