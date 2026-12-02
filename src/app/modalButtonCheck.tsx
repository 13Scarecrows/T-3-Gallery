import Link from 'next/link';

function CheckoutButton( isLoggedIn: boolean ) {
  if (isLoggedIn) {
    return (
      <Link href="/layer02" className="btn">
        Login
      </Link>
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
