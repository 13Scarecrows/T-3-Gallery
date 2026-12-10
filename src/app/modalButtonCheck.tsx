import Link from 'next/link';
import { useState } from "react";


export default function ModalButtonCheck( security: string, creation: string, verify: string) {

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

  if (security == "2853" && creation == "28532853" && verify == "62643") {
    return (
      <>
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
                              <label className="label">Please Choose a Profile Picture</label>
                              <fieldset className="fieldset">
                              <input type="file" className="file-input" />
                              <label className="label">Max size 1MB</label>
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
