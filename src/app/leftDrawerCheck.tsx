import Link from 'next/link';
import { useState } from "react";
import modalButtonCheck from 'src/app/modalButtonCheck'


export default function LeftDrawerCheck( username: string, email: string, passcode: string) {

    const [securityPass, setSecurityPass] = useState("");
    const handleSecurityPassChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSecurityPass(event.target.value);
    };
    const [creationDate, setCreationDate] = useState("");
    const handleCreationDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCreationDate(event.target.value);
    };
    const [verifyCode1, setVerifyCode1] = useState("");
    const handleVerifyCode1Change = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVerifyCode1(event.target.value);
    };

  if (username == "crowScareth" && email == "crowScareth13@gmail.com" && passcode == "2") {
    return (
        <>
                {/* AAAAAAAAAAAAAAAAAAAAAAA */
                /* LEFT Drawer content here */
                /* AAAAAAAAAAAAAAAAAAAAAAAA */}
                <div className="">
                  <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
                    {/* Button to activate Drawer */}
                    <div className="drawer-content">
                      <div className="tooltip">
                        <div className="tooltip-content">
                          <div className="animate-bounce text-red-400 -rotate-180 text-2xl font-black">GASP</div>
                        </div>
                        <label htmlFor="my-drawer-2" className="btn btn-ghost drawer-button"></label>
                      </div>
                    </div>
                    {/* Page content here */}
                    <div className="drawer-side">
                      <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                      <ul className="menu bg-base-200 min-h-full w-80 p-4">
                        {/* Sidebar content here */}
                        <label>Please Continue Logging In</label>
                        <label className="label">Security Passcode</label>
                        <input type="password" className="input" placeholder="Security Passcode" value={securityPass} onChange={handleSecurityPassChange} />
                        <label className="label">Date the Account Was Made</label>
                        <input type="password" className="input" placeholder="mm/dd/yyyy" value={creationDate} onChange={handleCreationDateChange}/>
                        <label className="label">Verification Code</label>
                        <div className="tooltip tooltip-right tooltip-primary">
                          <div className="tooltip-content">
                            <div className="animate-bounce text-white -rotate-2 text-xl font-black">The code is the 20-24th digits of pi</div>
                          </div>
                          <input type="password" className="input" placeholder="Verification Code" value={verifyCode1} onChange={handleVerifyCode1Change} />
                          <p>Current Security Passcode: {securityPass}</p>
                          <p>Current Account Creation Date: {creationDate}</p>
                          <p>Current Verification Code: {verifyCode1}</p>
                        </div>
                        {modalButtonCheck(securityPass, creationDate, verifyCode1)}
                        </ul>
                    </div>
                  </div>
        </>
                          
    );
  }
  else{
    return (
    <button className="btn" disabled>
      Login
    </button>
    );
  }
  
}
