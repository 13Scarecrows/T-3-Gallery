'use client'
import { desc } from "drizzle-orm";
import Link from "next/link";
import { useState } from "react";
import modalButtonCheck from 'src/app/modalButtonCheck'
import leftDrawerCheck from 'src/app/leftDrawerCheck'


export default function HomePage() {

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
                  <div className="tooltip tooltip-right tooltip-primary">
                    <div className="tooltip-content">
                      <div className="animate-bounce text-white -rotate-2 text-xl font-black">Needs to be 8 Characters Long</div>
                    </div>
                    <input type="password" className="input" id="PasswordInput"  placeholder="Password" value={password} onChange={handlePasswordChange} />
                  </div>
                  <div className="tooltip tooltip-bottom tooltip-start">
                  <div className="tooltip-content">
                      <div className="animate-bounce text-orange-400 text-xl font-black">Loading :(</div>
                    </div>
                    <button className="btn btn-neutral btn-wide">Login</button>
                    <span className="loading loading-spinner text-neutral"></span>
                  </div>
                  {leftDrawerCheck(username,email,password)}

                                 
              {/* Hero End */}
            </fieldset>
          </div>
        </div>

      {/* Page background end? Things just leave existence from here*/}
      </div>
    </div>
  </main>
  );
}
