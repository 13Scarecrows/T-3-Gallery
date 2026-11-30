'use client'
import { desc } from "drizzle-orm";
import Link from "next/link";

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
export default function HomePage() {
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
                  <input type="password" className="input" placeholder="Username" />
                  <label className="label">Email</label>
                  <input type="password" className="input" placeholder="Email" />
                  <label className="label">Password</label>
                  <input type="password" className="input" placeholder="Password" />



                {/* AAAAAAAAAAAAAAAAAAAAAAA */
                /* LEFT Drawer content here */
                /* AAAAAAAAAAAAAAAAAAAAAAAA */}
                <div className="justify-center">
                  <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
                    <div className="drawer-content">
                      {/* Page content here */}
                      <label htmlFor="my-drawer-2" className="btn btn-neutral drawer-button">Login</label>
                    </div>
                    <div className="drawer-side">
                      <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                      <ul className="menu bg-base-200 min-h-full w-80 p-4">
                        {/* Sidebar content here */}
                        <label>Please Continue Logging In</label>
                        <label className="label">Security Passcode</label>
                        <input type="password" className="input" placeholder="Security Passcode" />
                        <label className="label">Date the Account Was Made</label>
                        <input type="password" className="input" placeholder="mm/dd/yyyy" />
                        <label className="label">Verification Code</label>
                        <input type="password" className="input" placeholder="Verification Code" />
                        


                         {/* AAAAAAAAAAAAAAAAAA */
                          /*  Modal Window Here */
                          /* AAAAAAAAAAAAAAAAAA */}
                          <dialog id="my_modal_1" className="modal">
                            <div className="modal-box">
                              {/* Modal content */}
                              <h4 className="font-bold text-lg">We Still Need More Login Info</h4>
                              <label className="label">Current Account Age in Years</label>
                              <input type="password" className="input" placeholder="Years Old" />
                              <label className="label">Date the Account Was Last Used</label>
                              <input type="password" className="input" placeholder="mm/dd/yyyy" />
                              <label className="label">Another Verification Code</label>
                              <input type="password" className="input" placeholder="Verification Code" />
                              <label className="label">Please Input a 5 Page Essay for ME</label>
                              <fieldset className="fieldset">
                              <input type="file" className="file-input" />
                              <label className="label">Max size 200MB</label>
                              </fieldset>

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

                              
              {/* Hero End */}
            </fieldset>
          </div>
        </div>
      </div>
    </div>

  </main>
  );
}
