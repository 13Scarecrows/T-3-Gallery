'use client'
import { desc } from "drizzle-orm";
import Link from "next/link";
import { useState } from "react";



export default function HomePage() {

const mockURL = ["https://53pi0p1qzj.ufs.sh/f/GiNCL67dJz3E4tJsAOFlsSYTjV6CBORxiHqEgybcWpw2ItXh","https://53pi0p1qzj.ufs.sh/f/GiNCL67dJz3EXEZyI3Wsl94rcK8QCjzfitMPoOh2AgxVuLDY", "https://53pi0p1qzj.ufs.sh/f/GiNCL67dJz3EBRiJoZPTXhZjFlKNDvJ3O16uz5ad9bVq82PR", "https://53pi0p1qzj.ufs.sh/f/GiNCL67dJz3E1O8yOO2GtvzRKQYNEFHTnX6sqoWfbeJSVmud","https://53pi0p1qzj.ufs.sh/f/GiNCL67dJz3EdZWKbq71wv9OTAWfMJ7Yb2sEjB6yuL0RNSIZ"];
const description = ["<--- Henry", "welcome back 1/2 1235 125 6 6 1364 63 61 1263 346  1717", "crow 07", "true 1234", "CROW OF JUDGEMENT"];
const mockImages = mockURL.map((url, index, caption) =>({ 
        id: index + 1,
        url,
        caption: description[index],
      }));
const alertFunction = () => {
  alert("You have been scammed successfully sucker")
}

///////////////////////////////
//      Gathering inputs     //
///////////////////////////////
const [username, setUsername] = useState("");
const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setUsername(event.target.value);
};
const [email, setEmail] = useState("");
const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setEmail(event.target.value);
};
const [password, setPassword] = useState("");
const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setPassword(event.target.value);
};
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
const [currentAge, setCurrentAge] = useState("");
const handleCurrentAgeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setCurrentAge(event.target.value);
};
const [lastUse, setLastUse] = useState("");
const handleLastUseChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setLastUse(event.target.value);
};
const [verifyCode2, setVerifyCode2] = useState("");
const handleVerifyCode2Change = (event: React.ChangeEvent<HTMLInputElement>) => {
  setVerifyCode2(event.target.value);
};


  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-linear-to-t from-black to-blue-500 bg-url[]">
      <script src="script.js" defer></script>

        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl font-bold">Please Login</h1>
              <p className="py-6">
                If you do not remember any information, just get good
              </p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Username</label>
                  <input type="password" className="input" id="UsernameInput" placeholder="Username" value={username} onChange={handleUsernameChange} />
                  <label className="label">Email</label>
                  <input type="password" className="input" id="EmailInput"  placeholder="Email" value={email} onChange={handleEmailChange} />
                  <label className="label">Password</label>
                  <input type="password" className="input" id="PasswordInput"  placeholder="Password" value={password} onChange={handlePasswordChange} />
                  <div className="tooltip tooltip-bottom tooltip-start">
                  <div className="tooltip-content">
                      <div className="animate-bounce text-orange-400 text-xl font-black">Loading :(</div>
                    </div>
                    <p>Current username: {username}</p>
                    <p>Current email: {email}</p>
                    <p>Current password: {password}</p>
                    <button className="btn btn-neutral btn-wide">Login</button>
                    <span className="loading loading-spinner text-neutral"></span>
                  </div>


                                 
              {/* Hero End */}
            </fieldset>
          </div>
        </div>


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
                        


                         {/* AAAAAAAAAAAAAAAAAA */
                          /*  Modal Window Here */
                          /* AAAAAAAAAAAAAAAAAA */}
                          <dialog id="my_modal_1" className="modal">
                            <div className="modal-box">
                              {/* Modal content */}
                              <h4 className="font-bold text-lg">We Still Need More Login Info</h4>
                              <label className="label">Current Account Age in Years</label>
                              <input type="password" className="input" placeholder="Years Old" value={currentAge} onChange={handleCurrentAgeChange} />
                              <label className="label">Date the Account Was Last Used</label>
                              <input type="password" className="input" placeholder="mm/dd/yyyy" value={lastUse} onChange={handleLastUseChange} />
                              <label className="label">Another Verification Code </label>
                              <label className="label"> (a = 10 b = 34 c = ? a^2 + b^2 = c^2)</label>
                              <input type="password" className="input" placeholder="Verification Code" value={verifyCode2} onChange={handleVerifyCode2Change}  />
                              <label className="label">Please Input a File to Sacrifice</label>
                              <fieldset className="fieldset">
                              <input type="file" className="file-input" />
                              <label className="label">Max size 200MB</label>
                              </fieldset>
                              <p>Current Account Age: {currentAge}</p>
                              <p>Current Account Last Used: {lastUse}</p>
                              <p>Current Verification Code 2: {verifyCode2}</p>

                              <div className="modal-action">
                                <form method="dialog">
                                  {/* if there is a button in form, it will close the modal */}
                                  <button className="btn btn-neutral">Login</button>
                                </form>
                              </div>
                            </div>
                          </dialog>
                        <button
                          className="btn btn-neutral"
                          onClick={() => {
                            const modal = document.getElementById("my_modal_1") as HTMLDialogElement | null;
                            modal?.showModal();
                          }}
                        >Login</button> 
                        {/* Modal Window End */}


                      {/* Left Drawer End */}
                      </ul>
                    </div>
                  </div>

      {/* Page background end? Things just leave existence from here*/}
      </div>
    </div>
  </main>
  );
}
